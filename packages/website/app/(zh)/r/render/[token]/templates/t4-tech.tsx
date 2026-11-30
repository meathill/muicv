import { getSkillGroups, pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import { Fragment, type ReactNode } from 'react';
import { planResumeLayout } from './kit/plan';
import type { TemplateSlots } from './registry';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';
import styles from './templates.module.css';

export type T4Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

type Block = 'summary' | 'skills' | 'experience' | 'projects' | 'bottom';

function blockOf(kind: string): Block {
  if (kind === 'summary' || kind === 'experience' || kind === 'projects') return kind;
  if (kind === 'skills') return 'skills';
  // 教育 + 语言/荣誉/兴趣当前是同一个底部双栏区块。
  return 'bottom';
}

export default function T4Tech({ resume, lang, accent, slots, nameHeading }: T4Props) {
  const d = resume;
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const arr = (node: Parameters<typeof pickLang<string[]>>[0]) => pickLang<string[]>(node, lang) as string[];
  const altLang: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLang) as string;
  const plan = planResumeLayout(d, 't4-tech', lang);
  const hasExplicitGroups = (d.skills.groups ?? []).some((group) => group.items.length > 0);
  // t4 的旧三桶固定用小写 code/design/research 作为终端风标签；有自由分组时才用分组标签。
  const skillGroups: Array<{ label: string; items: string[] }> = hasExplicitGroups
    ? getSkillGroups(d, lang)
    : [
        { label: 'code', items: d.skills.code ?? [] },
        { label: 'design', items: d.skills.design ?? [] },
        { label: 'research', items: d.skills.research ? arr(d.skills.research) : [] },
      ].filter((group) => group.items.length > 0);
  const interestsRaw = pickLang<string[]>(d.interests, lang);
  const interests = Array.isArray(interestsRaw) ? interestsRaw : [];
  const hasEducation = plan.order.includes('education');
  const hasExtras =
    plan.order.includes('languages') || plan.order.includes('awards') || plan.order.includes('interests');
  const blocks: Block[] = [];
  for (const kind of plan.order) {
    const block = blockOf(kind);
    if (!blocks.includes(block)) blocks.push(block);
  }

  const bottom: ReactNode = (
    <section className={`${styles.t4__section} ${styles.t4__bottom}`}>
      {hasEducation ? (
        <div>
          <h2 className={styles.t4__h2}>education</h2>
          <div className={styles.t4__edu}>
            {d.education.map((e, i) => (
              <div key={i} className={styles.t4__eduRow}>
                <div className={styles.t4__eduHead}>
                  <b>{text(e.school)}</b>
                  <span className={styles.t4__eduMeta}>{e.period}</span>
                </div>
                <div className={styles.t4__eduDeg}>{text(e.degree)}</div>
                {e.detail ? <div className={styles.t4__eduDetail}>{text(e.detail)}</div> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {hasExtras ? (
        <div>
          <h2 className={styles.t4__h2}>extras</h2>
          <div className={styles.t4__extras}>
            {(plan.order.includes('languages') ? (d.languages ?? []) : []).map((lg, i) => (
              <div key={i}>
                {text(lg.name)} → <span className={styles.t4__extrasAccent}>{text(lg.level)}</span>
              </div>
            ))}
            {plan.order.includes('awards') && d.awards && d.awards.length > 0 ? (
              <div className={styles.t4__awards}>
                {d.awards.map((a) => `${a.year}  ${text(a.title)}`).join('  ·  ')}
              </div>
            ) : null}
            {plan.order.includes('interests') && interests.length > 0 ? (
              <div className={styles.t4__awards}>{interests.join('  ·  ')}</div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );

  const content: Record<Block, ReactNode> = {
    summary: (
      <section className={styles.t4__section}>
        <h2 className={styles.t4__h2}>summary</h2>
        <p className={styles.t4__summary}>{text(d.summary)}</p>
      </section>
    ),
    skills: (
      <section className={styles.t4__section}>
        <h2 className={styles.t4__h2}>stack</h2>
        <div className={styles.t4__skillGrid}>
          {skillGroups.map((group, groupIndex) => (
            <Fragment key={group.label}>
              <div className={styles.t4__skillLbl}>{group.label}</div>
              <div className={styles.t4__tags}>
                {group.items.map((item, i) => (
                  <span key={i} className={`${styles.t4__tag} ${groupIndex === 0 && i < 3 ? styles.t4__tagAlt : ''}`}>
                    {item}
                  </span>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </section>
    ),
    experience: (
      <section className={styles.t4__section}>
        <h2 className={styles.t4__h2}>
          experience <span className={styles.t4__h2Count}>[{d.experience.length}]</span>
        </h2>
        <div className={styles.t4__exp}>
          {d.experience.map((e, i) => (
            <div key={i} className={styles.t4__expRow}>
              <div className={styles.t4__expHead}>
                <span className={styles.t4__expRole}>{text(e.role)}</span>
                <span className={styles.t4__expOrg}>@ {text(e.org)}</span>
                <span className={styles.t4__expMeta}>{e.period}</span>
              </div>
              <ul>
                {arr(e.bullets).map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    ),
    projects: (
      <section className={styles.t4__section}>
        <h2 className={styles.t4__h2}>
          projects <span className={styles.t4__h2Count}>[{d.projects.length}]</span>
        </h2>
        <div className={styles.t4__projects}>
          {d.projects.map((pr, i) => (
            <div key={i} className={styles.t4__projCard}>
              <div className={styles.t4__projCardHead}>
                <b>{text(pr.name)}</b>
                {pr.period ? <span className={styles.t4__projMeta}>{pr.period}</span> : null}
              </div>
              {pr.stack ? <div className={styles.t4__projStack}>{pr.stack}</div> : null}
              <p className={styles.t4__projDesc}>{text(pr.desc)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
    bottom,
  };

  return (
    <TemplatePage className={styles.t4} accent={accent} density={plan.density}>
      <header className={styles.t4__head}>
        {d.photoUrl ? (
          <div className={styles.t4__photo} data-photo-slot>
            <img src={d.photoUrl} alt="" width={200} height={266} decoding="async" />
            {slots?.photo}
          </div>
        ) : slots?.photo ? (
          <div className={styles.t4__photo} data-photo-slot>
            {slots.photo}
          </div>
        ) : null}
        <div>
          <ResumeName as={nameHeading} className={styles.t4__name}>
            {text(d.name)}
            {altName ? (
              <span className={styles.t4__nameTag}>
                {'// '}
                {altName}
              </span>
            ) : null}
          </ResumeName>
          <div className={styles.t4__title}>whoami → {text(d.title)}</div>
        </div>
        <div className={styles.t4__contact}>
          {d.contact.email ? (
            <span>
              <b>email</b> {d.contact.email}
            </span>
          ) : null}
          {d.contact.phone ? (
            <span>
              <b>phone</b> {d.contact.phone}
            </span>
          ) : null}
          {d.contact.web ? (
            <span>
              <b>web</b> {d.contact.web}
            </span>
          ) : null}
          {d.contact.github ? (
            <span>
              <b>git</b> {d.contact.github}
            </span>
          ) : null}
          {d.contact.location ? (
            <span>
              <b>loc</b> {text(d.contact.location)}
            </span>
          ) : null}
          {(d.contact.links ?? []).map((link) => (
            <span key={link.url} title={link.label}>
              <b>link</b> {link.url}
            </span>
          ))}
        </div>
      </header>

      {blocks.map((block) => (
        <Fragment key={block}>{content[block]}</Fragment>
      ))}
    </TemplatePage>
  );
}
