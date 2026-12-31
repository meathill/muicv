import type { StoreApi, UseBoundStore } from 'zustand';

import { EMPTY_PREVIEW_TABS } from './preview-tabs.ts';
import { deriveActiveProfile } from './store-helpers.ts';
import type { AppStore } from './store-types.ts';

export function bindProfileSessionTabReset(store: UseBoundStore<StoreApi<AppStore>>): void {
  store.subscribe((state, previous) => {
    if (state.activeProfile?.id !== previous.activeProfile?.id || state.session?.id !== previous.session?.id) {
      store.setState({ previewTabs: EMPTY_PREVIEW_TABS, previewDrawerOpen: false });
    }
  });
}

async function ensureProfileAfterLogin(store: UseBoundStore<StoreApi<AppStore>>): Promise<void> {
  const cfg = await window.muicv.profile.ensureDefault();
  store.setState({ config: cfg, activeProfile: deriveActiveProfile(cfg) });
  await store.getState().loadConversations();
}

export async function runStoreBootstrap(store: UseBoundStore<StoreApi<AppStore>>): Promise<void> {
  await store.getState().refreshSession();
  if (store.getState().session) {
    await ensureProfileAfterLogin(store);
  }

  window.muicv.session.onAutoLogin(async (result) => {
    if (result.status === 'ok') {
      await store.getState().loadConfig();
      store.getState().setSession(result.session);
      await ensureProfileAfterLogin(store);
    } else if (result.status !== 'no-key') {
      console.warn('[auto-login] failed', result);
    }
  });

  window.muicv.session.onMuirouterLinked(async (result) => {
    if (result.status === 'ok') {
      await store.getState().refreshSession();
    } else {
      console.warn('[muirouter-linked] failed', result);
    }
  });

  window.muicv.updater.onStatus((status) => {
    store.getState().setUpdaterStatus(status);
  });
  void window.muicv.updater.getStatus().then((status) => {
    store.getState().setUpdaterStatus(status);
  });

  store.setState({ bootstrapping: false });
}
