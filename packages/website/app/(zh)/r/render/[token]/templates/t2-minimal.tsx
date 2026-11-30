import { getSkillGroups, pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import { Fragment, type ReactNode } from 'react';
import { planResumeLayout } from './kit/plan';
import type { TemplateSlots } from './registry';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';
import styles from './templates.module.css';

export type T2Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

type Block = 'summary' | 'experience' | 'education' | 'projects' | 'skills';

function blockOf(kind: string): Block {
  if (kind === 'summary' || kind === 'experience' || kind === 'education' || kind === 'projects') return kind;
  // 技能/语言/荣誉/兴趣共用技能区块，避免拆成多个空标题。
  return 'skills';
}

export default function T2Minimal({ resume, lang, accent, slots, nameHeading }: T2Props) {
  const d = resume;
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const arr = (node: Parameters<typeof pickLang<string[]>>[0]) => pickLang<string[]>(node, lang) as string[];
  const plan = planResumeLayout(d, 't2-minimal', lang);
  const skillGroups = getSkillGroups(d, lang);
  const interestsRaw = pickLang<string[]>(d.interests, lang);
  const interests = Array.isArray(interestsRaw) ? interestsRaw : [];
  const blocks: Block[] = [];
  for (const kind of plan.order) {
    const block = blockOf(kind);
    if (!blocks.includes(block)) blocks.push(block);
  }

  const content: Record<Block, ReactNode> = {
    summary: (
      <section className={styles.t2__section}>
        <h2 className={styles.t2__h2}>{lang === 'en' ? 'About' : '关于'}</h2>
        <div className={styles.t2__col}>
          <p className={styles.t2__summary}>{text(d.summary)}</p>
        </div>
      </section>
    ),
    experience: (
      <section className={styles.t2__section}>
        <h2 className={styles.t2__h2}>{lang === 'en' ? 'Experience' : '工作'}</h2>
        <div className={styles.t2__col}>
          <div className={styles.t2__exp}>
            {d.experience.map((e, i) => (
              <div key={i} className={styles.t2__expRow}>
                <div className={styles.t2__expHead}>
                  <span className={styles.t2__expOrg}>{text(e.org)}</span>
                  <span className={styles.t2__expRole}>{text(e.role)}</span>
                </div>
                <div className={styles.t2__expMeta}>
                  {e.period}
                  {e.location ? ` · ${text(e.location)}` : ''}
                </div>
                <ul className={styles.t2__expBullets}>
                  {arr(e.bullets).map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),
    education: (
      <section className={styles.t2__section}>
        <h2 className={styles.t2__h2}>{lang === 'en' ? 'Education' : '教育'}</h2>
        <div className={styles.t2__col}>
          {d.education.map((e, i) => (
            <div key={i} className={styles.t2__eduRow}>
              <div className={styles.t2__rowSpace}>
                <div>
                  <b>{text(e.school)}</b>
                  <span className={styles.t2__eduDeg}> · {text(e.degree)}</span>
                </div>
                <span className={styles.t2__eduMeta}>{e.period}</span>
              </div>
              {e.detail ? <div className={styles.t2__eduMeta}>{text(e.detail)}</div> : null}
            </div>
          ))}
        </div>
      </section>
    ),
    projects: (
      <section className={styles.t2__section}>
        <h2 className={styles.t2__h2}>{lang === 'en' ? 'Projects' : '项目'}</h2>
        <div className={styles.t2__col}>
          {d.projects.map((pr, i) => (
            <div key={i} className={styles.t2__projRow}>
              <b>{text(pr.name)}</b>
              {pr.stack ? <div className={styles.t2__projStack}>{pr.stack}</div> : null}
              {pr.period ? <div className={styles.t2__projMeta}>{pr.period}</div> : null}
              <p className={styles.t2__projDesc}>{text(pr.desc)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: (
      <section className={styles.t2__section}>
        <h2 className={styles.t2__h2}>{lang === 'en' ? 'Skills' : '技能'}</h2>
        <div className={`${styles.t2__col} ${styles.t2__skills}`}>
          {skillGroups.map((group, i) => (
            <div key={i}>
              <b>{group.label} —</b> {group.items.join(' · ')}
            </div>
          ))}
          {plan.order.includes('languages') && d.languages && d.languages.length > 0 ? (
            <div>
              <b>{lang === 'en' ? 'Languages' : '语言'} —</b>{' '}
              {d.languages.map((lg) => `${text(lg.name)} (${text(lg.level)})`).join(' · ')}
            </div>
          ) : null}
          {plan.order.includes('awards') && d.awards && d.awards.length > 0 ? (
            <div>
              <b>{lang === 'en' ? 'Awards' : '荣誉'} —</b>{' '}
              {d.awards.map((a) => `${a.year} ${text(a.title)}`).join(' · ')}
            </div>
          ) : null}
          {plan.order.includes('interests') && interests.length > 0 ? (
            <div>
              <b>{lang === 'en' ? 'Interests' : '兴趣'} —</b> {interests.join(' · ')}
            </div>
          ) : null}
        </div>
      </section>
    ),
  };

  return (
    <TemplatePage className={styles.t2} accent={accent} density={plan.density}>
      <header className={styles.t2__top}>
        {d.photoUrl || slots?.photo ? (
          <div className={styles.t2__photo} data-photo-slot>
            {d.photoUrl ? <img src={d.photoUrl} alt="" width={96} height={96} decoding="async" /> : null}
            {slots?.photo}
          </div>
        ) : null}
        <div className={styles.t2__identity}>
          <ResumeName as={nameHeading} className={styles.t2__name}>
            {text(d.name)}
          </ResumeName>
          <div className={styles.t2__title}>{text(d.title)}</div>
        </div>
        <div className={styles.t2__contact}>
          {d.contact.location ? (
            <span>
              <b>{text(d.contact.location)}</b>
            </span>
          ) : null}
          {d.contact.email ? <span>{d.contact.email}</span> : null}
          {d.contact.phone ? <span>{d.contact.phone}</span> : null}
          {d.contact.web ? <span>{d.contact.web}</span> : null}
          {d.contact.github ? <span>{d.contact.github}</span> : null}
          {(d.contact.links ?? []).map((link) => (
            <span key={link.url} title={link.label}>
              {link.url}
            </span>
          ))}
        </div>
      </header>

      <div className={styles.t2__body}>
        {blocks.map((block) => (
          <Fragment key={block}>{content[block]}</Fragment>
        ))}
      </div>
    </TemplatePage>
  );
}
