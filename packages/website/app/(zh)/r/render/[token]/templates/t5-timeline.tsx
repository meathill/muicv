import { getSkillGroups, pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import { Fragment, type ReactNode } from 'react';
import { planResumeLayout } from './kit/plan';
import type { TemplateSlots } from './registry';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';
import styles from './templates.module.css';

export type T5Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

type Block = 'summary' | 'timeline' | 'bottom';

function blockOf(kind: string): Block {
  if (kind === 'summary') return 'summary';
  if (kind === 'experience' || kind === 'education') return 'timeline';
  return 'bottom';
}

export default function T5Timeline({ resume, lang, accent, slots, nameHeading }: T5Props) {
  const d = resume;
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const arr = (node: Parameters<typeof pickLang<string[]>>[0]) => pickLang<string[]>(node, lang) as string[];
  const altLang: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLang) as string;
  const plan = planResumeLayout(d, 't5-timeline', lang);
  const skillGroups = getSkillGroups(d, lang);
  const interestsRaw = pickLang<string[]>(d.interests, lang);
  const interests = Array.isArray(interestsRaw) ? interestsRaw : [];
  const timelineKinds = plan.order.filter((kind) => kind === 'experience' || kind === 'education');
  const hasTimeline = timelineKinds.length > 0;
  const hasSkillsBlock =
    plan.order.includes('skills') ||
    plan.order.includes('languages') ||
    plan.order.includes('awards') ||
    plan.order.includes('interests');
  const hasBottom = plan.order.includes('projects') || hasSkillsBlock;
  const blocks: Block[] = [];
  for (const kind of plan.order) {
    const block = blockOf(kind);
    if (!blocks.includes(block)) blocks.push(block);
  }

  const timeline: ReactNode = (
    <section className={styles.t5__section}>
      <h2 className={styles.t5__h2}>{lang === 'en' ? 'Career Timeline' : '经历时间线'}</h2>
      <div className={styles.t5__rail}>
        {timelineKinds.map((kind, index) =>
          kind === 'experience' ? (
            <Fragment key={`exp-${index}`}>
              {d.experience.map((e, i) => (
                <div key={i} className={styles.t5__node}>
                  <div className={styles.t5__expHead}>
                    <span className={styles.t5__expRole}>{text(e.role)}</span>
                    <span className={styles.t5__expOrg}>{text(e.org)}</span>
                    <span className={styles.t5__expMeta}>
                      {e.period}
                      {e.location ? `  ·  ${text(e.location)}` : ''}
                    </span>
                  </div>
                  <ul>
                    {arr(e.bullets).map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Fragment>
          ) : (
            <Fragment key={`edu-${index}`}>
              {d.education.map((e, i) => (
                <div key={i} className={styles.t5__node}>
                  <div className={styles.t5__expHead}>
                    <span className={styles.t5__expRole}>{text(e.school)}</span>
                    <span className={styles.t5__expOrg}>{text(e.degree)}</span>
                    <span className={styles.t5__expMeta}>{e.period}</span>
                  </div>
                  {e.detail ? <div className={styles.t5__nodeDetail}>{text(e.detail)}</div> : null}
                </div>
              ))}
            </Fragment>
          ),
        )}
      </div>
    </section>
  );

  const bottom: ReactNode = (
    <section className={`${styles.t5__section} ${styles.t5__bottom}`}>
      {plan.order.includes('projects') ? (
        <div>
          <h2 className={styles.t5__h2}>{lang === 'en' ? 'Projects' : '代表项目'}</h2>
          <div className={styles.t5__projects}>
            {d.projects.map((pr, i) => (
              <div key={i} className={styles.t5__proj}>
                <div className={styles.t5__projHead}>
                  <div>
                    <b>{text(pr.name)}</b>
                    {pr.stack ? <span className={styles.t5__projStack}> {pr.stack}</span> : null}
                  </div>
                  {pr.period ? <span className={styles.t5__projPeriod}>{pr.period}</span> : null}
                </div>
                <p className={styles.t5__projDesc}>{text(pr.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {hasSkillsBlock ? (
        <div>
          <h2 className={styles.t5__h2}>{lang === 'en' ? 'Skills & Languages' : '技能与语言'}</h2>
          <div className={styles.t5__skills}>
            {skillGroups.map((group, i) => (
              <div key={i} className={styles.t5__skillRow}>
                <span className={styles.t5__skillLbl}>{group.label}</span>
                <span className={styles.t5__skillItems}>{group.items.join(' · ')}</span>
              </div>
            ))}
          </div>
          {plan.order.includes('languages') && d.languages && d.languages.length > 0 ? (
            <div className={styles.t5__lang}>
              {d.languages.map((lg, i) => (
                <div key={i}>
                  <span>{text(lg.name)}</span>
                  <span className={styles.t5__lvl}>{text(lg.level)}</span>
                </div>
              ))}
            </div>
          ) : null}
          {plan.order.includes('awards') && d.awards && d.awards.length > 0 ? (
            <div className={styles.t5__lang}>
              {d.awards.map((a, i) => (
                <div key={i}>
                  <span>{text(a.title)}</span>
                  <span className={styles.t5__lvl}>{a.year}</span>
                </div>
              ))}
            </div>
          ) : null}
          {plan.order.includes('interests') && interests.length > 0 ? (
            <div className={styles.t5__lang}>{interests.join(' · ')}</div>
          ) : null}
        </div>
      ) : null}
    </section>
  );

  const content: Record<Block, ReactNode> = {
    summary: (
      <section className={styles.t5__section}>
        <h2 className={styles.t5__h2}>{lang === 'en' ? 'Profile' : '个人简介'}</h2>
        <p className={styles.t5__summary}>{text(d.summary)}</p>
      </section>
    ),
    timeline: hasTimeline ? timeline : null,
    bottom: hasBottom ? bottom : null,
  };

  return (
    <TemplatePage className={styles.t5} accent={accent} density={plan.density}>
      <header className={styles.t5__head}>
        <div>
          <ResumeName as={nameHeading} className={styles.t5__name}>
            {text(d.name)}
            {altName && lang === 'zh' ? <span className={styles.t5__nameEn}>{altName}</span> : null}
          </ResumeName>
          <div className={styles.t5__title}>{text(d.title)}</div>
          {d.tagline ? <p className={styles.t5__tag}>{text(d.tagline)}</p> : null}
          <div className={styles.t5__contact}>
            {d.contact.location || d.contact.email ? (
              <div>
                <b>{lang === 'en' ? 'Where' : '所在'}</b>
                {[text(d.contact.location), d.contact.email].filter(Boolean).join('  ·  ')}
              </div>
            ) : null}
            {d.contact.web || d.contact.github || d.contact.phone || (d.contact.links?.length ?? 0) > 0 ? (
              <div>
                <b>{lang === 'en' ? 'Online' : '在线'}</b>
                {[d.contact.web, d.contact.github, d.contact.phone]
                  .filter(Boolean)
                  .concat((d.contact.links ?? []).map((link) => link.url))
                  .join('  ·  ')}
              </div>
            ) : null}
          </div>
        </div>
        {d.photoUrl ? (
          <div className={styles.t5__photo} data-photo-slot>
            <img src={d.photoUrl} alt="" width={200} height={266} decoding="async" />
            {slots?.photo}
          </div>
        ) : slots?.photo ? (
          <div className={styles.t5__photo} data-photo-slot>
            {slots.photo}
          </div>
        ) : null}
      </header>

      {blocks.map((block) => (
        <Fragment key={block}>{content[block]}</Fragment>
      ))}
    </TemplatePage>
  );
}
