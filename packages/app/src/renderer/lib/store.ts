import { create } from 'zustand';

import { DEFAULT_CONFIG } from '../../shared/types.ts';
import { closePreviewTab, EMPTY_PREVIEW_TABS, openPreviewTab } from './preview-tabs.ts';
import { bindProfileSessionTabReset, runStoreBootstrap } from './store-bootstrap.ts';
import {
  clampRightWidth,
  deriveActiveProfile,
  loadRightWidth,
  matchAutoPromptFor,
  onboardingDraftFor,
  onboardingTitle,
  RIGHT_WIDTH_KEY,
  routeFor,
  toSummary,
  translateWriteError,
} from './store-helpers.ts';
import type { AppStore, OnboardingStart, View } from './store-types.ts';

export type { AppStore, OnboardingStart, View };
export { matchAutoPromptFor, routeFor };

export const useAppStore = create<AppStore>((set, get) => ({
  view: 'login',
  setView: (v) => set({ view: v }),

  bootstrapping: true,

  config: DEFAULT_CONFIG,
  activeProfile: null,
  loadConfig: async () => {
    const cfg = await window.muicv.config.get();
    set({ config: cfg, activeProfile: deriveActiveProfile(cfg) });
  },
  patchConfig: async (patch) => {
    const next = await window.muicv.config.set(patch);
    set({ config: next, activeProfile: deriveActiveProfile(next) });
  },
  createProfileInDocuments: async (name) => {
    const r = await window.muicv.profile.createInDocuments(name);
    if (r.ok) {
      await get().loadConfig();
      await get().loadConversations();
    }
    return { ok: r.ok, message: r.message };
  },
  createProfilePickFolder: async (name) => {
    const r = await window.muicv.profile.pickFolder(name);
    if (r.ok) {
      await get().loadConfig();
      await get().loadConversations();
    }
    return { ok: r.ok, message: r.message };
  },
  switchProfile: async (id) => {
    const next = await window.muicv.profile.switchTo(id);
    set({ config: next, activeProfile: deriveActiveProfile(next), activeConversation: null });
    await get().loadConversations();
  },
  renameProfile: async (id, name) => {
    const next = await window.muicv.profile.rename(id, name);
    set({ config: next, activeProfile: deriveActiveProfile(next) });
  },
  removeProfile: async (id) => {
    const next = await window.muicv.profile.remove(id);
    set({ config: next, activeProfile: deriveActiveProfile(next), activeConversation: null });
    await get().loadConversations();
  },
  openProfileInFinder: (id) => window.muicv.profile.openInFinder(id),

  session: null,
  setSession: (s) => {
    set({ session: s });
    set((st) => ({ view: routeFor(s, st.view, st.config.onboardingCompleted) }));
  },
  refreshSession: async () => {
    await get().loadConfig();
    const result = await window.muicv.session.check();
    get().setSession(result.status === 'ok' ? result.session : null);
  },
  logout: async () => {
    await window.muicv.session.logout();
    await get().loadConfig();
    get().setSession(null);
    set({ activeConversation: null, conversations: [] });
  },

  // -------------------- Conversations --------------------

  conversations: [],
  activeConversation: null,
  loadConversations: async () => {
    const profileId = get().activeProfile?.id;
    if (!profileId) {
      set({ conversations: [] });
      return;
    }
    const list = await window.muicv.conversation.list(profileId);
    set({ conversations: list });
  },
  switchConversation: async (convId) => {
    const profileId = get().activeProfile?.id;
    if (!profileId) return;
    const conv = await window.muicv.conversation.get(profileId, convId);
    set({ activeConversation: conv, view: 'chat' });
  },
  createConversation: async (type, title, autoText) => {
    const profileId = get().activeProfile?.id;
    if (!profileId) throw new Error('no-active-profile');
    const conv = await window.muicv.conversation.create({ profileId, type, ...(title ? { title } : {}) });
    set((st) => ({
      conversations: [toSummary(conv), ...st.conversations],
      activeConversation: conv,
      view: 'chat',
      ...(autoText ? { autoSend: { convId: conv.id, text: autoText } } : {}),
    }));
    return conv;
  },
  forkConversation: async (messageId, title) => {
    const profileId = get().activeProfile?.id;
    const convId = get().activeConversation?.id;
    if (!profileId || !convId) throw new Error('no-active-conversation');
    const forked = await window.muicv.conversation.fork(profileId, convId, messageId, title);
    set((st) => ({
      conversations: [toSummary(forked), ...st.conversations],
      activeConversation: forked,
      view: 'chat',
    }));
    return forked;
  },
  rollbackConversation: async (messageId) => {
    const profileId = get().activeProfile?.id;
    const convId = get().activeConversation?.id;
    if (!profileId || !convId) throw new Error('no-active-conversation');
    const { conversation, rolledBackContent, attachments } = await window.muicv.conversation.rollback(
      profileId,
      convId,
      messageId,
    );
    set((st) => ({
      conversations: st.conversations.map((c) => (c.id === convId ? toSummary(conversation) : c)),
      activeConversation: conversation,
    }));
    return { rolledBackContent, attachments };
  },
  renameConversation: async (convId, title) => {
    const profileId = get().activeProfile?.id;
    if (!profileId) return;
    await window.muicv.conversation.rename(profileId, convId, title);
    set((st) => ({
      conversations: st.conversations.map((c) => (c.id === convId ? { ...c, title } : c)),
      activeConversation:
        st.activeConversation?.id === convId ? { ...st.activeConversation, title } : st.activeConversation,
    }));
  },
  removeConversation: async (convId) => {
    const profileId = get().activeProfile?.id;
    if (!profileId) return;
    await window.muicv.conversation.remove(profileId, convId);
    set((st) => ({
      conversations: st.conversations.filter((c) => c.id !== convId),
      activeConversation: st.activeConversation?.id === convId ? null : st.activeConversation,
    }));
  },

  pushMessage: (m) =>
    set((s) =>
      s.activeConversation
        ? { activeConversation: { ...s.activeConversation, messages: [...s.activeConversation.messages, m] } }
        : {},
    ),
  appendAssistantText: (id, delta) =>
    set((s) =>
      s.activeConversation
        ? {
            activeConversation: {
              ...s.activeConversation,
              messages: s.activeConversation.messages.map((m) =>
                m.id === id ? { ...m, content: m.content + delta } : m,
              ),
            },
          }
        : {},
    ),
  appendReasoningText: (id, delta) =>
    set((s) =>
      s.activeConversation
        ? {
            activeConversation: {
              ...s.activeConversation,
              messages: s.activeConversation.messages.map((m) =>
                m.id === id ? { ...m, reasoning: (m.reasoning ?? '') + delta } : m,
              ),
            },
          }
        : {},
    ),
  attachToolCall: (id, call) =>
    set((s) =>
      s.activeConversation
        ? {
            activeConversation: {
              ...s.activeConversation,
              messages: s.activeConversation.messages.map((m) =>
                m.id === id ? { ...m, toolCalls: [...(m.toolCalls ?? []), call] } : m,
              ),
            },
          }
        : {},
    ),
  updateToolOutput: (id, toolCallId, output) =>
    set((s) =>
      s.activeConversation
        ? {
            activeConversation: {
              ...s.activeConversation,
              messages: s.activeConversation.messages.map((m) =>
                m.id === id
                  ? { ...m, toolCalls: (m.toolCalls ?? []).map((c) => (c.id === toolCallId ? { ...c, output } : c)) }
                  : m,
              ),
            },
          }
        : {},
    ),
  attachArtifact: (id, artifact) =>
    set((s) =>
      s.activeConversation
        ? {
            activeConversation: {
              ...s.activeConversation,
              messages: s.activeConversation.messages.map((m) =>
                m.id === id ? { ...m, artifacts: [...(m.artifacts ?? []), artifact] } : m,
              ),
            },
          }
        : {},
    ),
  resetMessages: () =>
    set((s) => (s.activeConversation ? { activeConversation: { ...s.activeConversation, messages: [] } } : {})),
  patchMessageFeedback: (messageId, patch) => {
    const state = get();
    const conv = state.activeConversation;
    if (!conv) return;
    set({
      activeConversation: {
        ...conv,
        messages: conv.messages.map((m) =>
          m.id === messageId ? { ...m, feedback: { ...(m.feedback ?? {}), ...patch } } : m,
        ),
      },
    });
    const profileId = state.activeProfile?.id;
    if (!profileId) return;
    void window.muicv.conversation.setMessageFeedback(profileId, conv.id, messageId, patch).catch(() => {});
  },
  applyBalance: (balance) => set((s) => (s.session ? { session: { ...s.session, balance } } : {})),

  onboardingDraft: null,
  completeOnboarding: async (start) => {
    const profileId = get().activeProfile?.id;
    const conversation = profileId ? await get().createConversation('core', onboardingTitle(start)) : null;
    const next = await window.muicv.config.set({ onboardingCompleted: true });
    set({
      config: next,
      activeProfile: deriveActiveProfile(next),
      onboardingDraft: onboardingDraftFor(start),
      view: 'chat',
      ...(conversation ? { activeConversation: conversation } : {}),
    });
  },
  skipOnboarding: async () => {
    const next = await window.muicv.config.set({ onboardingCompleted: true });
    set({ config: next, activeProfile: deriveActiveProfile(next), onboardingDraft: null, view: 'chat' });
  },
  clearOnboardingDraft: () => set({ onboardingDraft: null }),

  autoSend: null,
  clearAutoSend: () => set({ autoSend: null }),

  activeChannel: null,
  activeAssistantId: null,
  setActiveChannel: (channelId, assistantId) =>
    set({ activeChannel: channelId, activeAssistantId: assistantId ?? null }),

  // -------------------- 三栏 UI --------------------

  leftCollapsed: false,
  rightCollapsed: true,
  rightPanelTreeRoot: null,
  rightPanelView: 'preview',
  previewDrawerOpen: false,
  previewTabs: EMPTY_PREVIEW_TABS,
  rightPanelWidth: loadRightWidth(),
  toggleLeft: () => set((s) => ({ leftCollapsed: !s.leftCollapsed })),
  toggleRight: () =>
    set((s) => {
      const willCollapse = !s.rightCollapsed;
      return { rightCollapsed: willCollapse, previewDrawerOpen: willCollapse ? false : s.previewDrawerOpen };
    }),
  setRightPanelView: (v) => set({ rightPanelView: v }),
  openFileTree: (path) => {
    const root = path ?? get().activeProfile?.dir;
    if (!root) return;
    set({ rightPanelTreeRoot: root, rightPanelView: 'tree', rightCollapsed: false });
  },
  openRightPanel: (path) =>
    set((s) => ({
      previewTabs: openPreviewTab(s.previewTabs, path),
      rightPanelView: 'preview',
      rightCollapsed: false,
      previewDrawerOpen: false,
    })),
  closePreviewTab: (path) =>
    set((s) => {
      const nextTabs = closePreviewTab(s.previewTabs, path);
      const hasTabs = nextTabs.paths.length > 0;
      return {
        previewTabs: nextTabs,
        rightPanelView: hasTabs ? s.rightPanelView : s.rightPanelTreeRoot ? 'tree' : 'preview',
        rightCollapsed: hasTabs || s.rightPanelTreeRoot !== null ? s.rightCollapsed : true,
        previewDrawerOpen: hasTabs ? s.previewDrawerOpen : false,
      };
    }),
  openDrawerPreview: (path) =>
    set((s) => ({
      previewTabs: path ? openPreviewTab(s.previewTabs, path) : s.previewTabs,
      previewDrawerOpen: true,
    })),
  closeDrawerPreview: () => set({ previewDrawerOpen: false }),
  hidePreview: () => set({ previewDrawerOpen: false }),
  showPreview: () =>
    set((s) => ({
      rightCollapsed: false,
      rightPanelView: s.previewTabs.activePath !== null ? 'preview' : s.rightPanelView,
    })),
  closeRightPanel: () => set({ rightCollapsed: true, previewDrawerOpen: false }),
  setRightPanelWidth: (w) => {
    const clamped = clampRightWidth(w);
    set({ rightPanelWidth: clamped });
    try {
      localStorage.setItem(RIGHT_WIDTH_KEY, String(clamped));
    } catch {}
  },

  // -------------------- Editor view --------------------

  editorOpenPath: null,
  editorBuffer: '',
  editorOriginal: '',
  editorSaving: false,
  editorLastSavedAt: null,
  editorError: null,
  openEditorFile: async (path) => {
    set({ editorError: null });
    const content = await window.muicv.fs.read(path);
    if (content === null) {
      set({
        editorOpenPath: path,
        editorBuffer: '',
        editorOriginal: '',
        editorError: '文件读取失败（可能已被外部移动 / 删除）',
      });
      return;
    }
    set({ editorOpenPath: path, editorBuffer: content, editorOriginal: content, editorLastSavedAt: null });
  },
  setEditorBuffer: (text) => set({ editorBuffer: text }),
  saveEditor: async () => {
    const { editorOpenPath, editorBuffer } = get();
    if (!editorOpenPath) return { ok: false };
    set({ editorSaving: true, editorError: null });
    const result = await window.muicv.fs.write(editorOpenPath, editorBuffer);
    if (result.ok) {
      set({ editorOriginal: editorBuffer, editorSaving: false, editorLastSavedAt: Date.now(), editorError: null });
      return { ok: true };
    }
    set({ editorSaving: false, editorError: translateWriteError(result.error) });
    return { ok: false };
  },
  closeEditorFile: () =>
    set({ editorOpenPath: null, editorBuffer: '', editorOriginal: '', editorLastSavedAt: null, editorError: null }),

  updaterStatus: { phase: 'idle' },
  setUpdaterStatus: (status) => set({ updaterStatus: status }),
}));

bindProfileSessionTabReset(useAppStore);

export async function bootstrap(): Promise<void> {
  await runStoreBootstrap(useAppStore);
}
