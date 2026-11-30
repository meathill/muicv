import { getSkillGroups, pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import { Fragment, type ReactNode } from 'react';
import { planResumeLayout } from './kit/plan';
import type { TemplateSlots } from './registry';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';
import styles from './templates.module.css';

export type T6Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

type Block = 'summary' | 'education' | 'experience' | 'publications' | 'projects' | 'awards' | 'skills';

function blockOf(kind: string): Block {
  if (
    kind === 'summary' ||
    kind === 'education' ||
    kind === 'experience' ||
    kind === 'publications' ||
    kind === 'projects' ||
    kind === 'awards'
  ) {
    return kind;
  }
  return 'skills';
}

export default function T6Academic({ resume, lang, accent, slots, nameHeading }: T6Props) {
  const d = resume;
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const arr = (node: Parameters<typeof pickLang<string[]>>[0]) => pickLang<string[]>(node, lang) as string[];
  const altLang: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLang) as string;
  const plan = planResumeLayout(d, 't6-academic', lang);
  const hasExplicitGroups = (d.skills.groups ?? []).some((group) => group.items.length > 0);
  // 学术风格的旧三桶有专门措辞（编程/设计工具/研究方法），有自由分组时才用分组标签。
  const skillGroups: Array<{ label: string; items: string[] }> = hasExplicitGroups
    ? getSkillGroups(d, lang)
    : [
        { label: lang === 'en' ? 'Programming' : '编程', items: d.skills.code ?? [] },
        { label: lang === 'en' ? 'Design Tools' : '设计工具', items: d.skills.design ?? [] },
        {
          label: lang === 'en' ? 'Research' : '研究方法',
          items: d.skills.research ? arr(d.skills.research) : [],
        },
      ].filter((group) => group.items.length > 0);
  const interestsRaw = pickLang<string[]>(d.interests, lang);
  const interests = Array.isArray(interestsRaw) ? interestsRaw : [];
  const blocks: Block[] = [];
  for (const kind of plan.order) {
    const block = blockOf(kind);
    if (!blocks.includes(block)) blocks.push(block);
  }

  const content: Record<Block, ReactNode> = {
    summary: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Research Statement' : '研究自述'}</h2>
        <p className={styles.t6__statement}>{text(d.summary)}</p>
      </>
    ),
    education: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Education' : '教育背景'}</h2>
        {d.education.map((e, i) => (
          <div key={i} className={styles.t6__row}>
            <div className={styles.t6__yr}>{e.period}</div>
            <div>
              <b>{text(e.school)}</b>
              <em>, {text(e.degree)}</em>
              {e.detail ? <p className={styles.t6__rowDesc}>{text(e.detail)}</p> : null}
            </div>
          </div>
        ))}
      </>
    ),
    experience: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Research & Professional Experience' : '研究与工作经历'}</h2>
        {d.experience.map((e, i) => (
          <div key={i} className={styles.t6__row}>
            <div className={styles.t6__yr}>{e.period}</div>
            <div>
              <b>{text(e.role)}</b>
              <em>, {text(e.org)}</em>
              {e.location ? <span className={styles.t6__rowMeta}>{text(e.location)}</span> : null}
              <ul>
                {arr(e.bullets).map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </>
    ),
    publications: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Publications' : '发表论文'}</h2>
        <div className={styles.t6__pubs}>
          {(d.publications ?? []).map((pub, i) => (
            <div key={i} className={styles.t6__pubRow}>
              <div>
                <span className={styles.t6__pubAuth}>{pub.authors}</span>
                {pub.year ? ` (${pub.year}).` : '.'} <span className={styles.t6__pubTitle}>{text(pub.title)}</span>{' '}
                <span className={styles.t6__pubVen}>
                  <em>{pub.venue}</em>.
                </span>
              </div>
            </div>
          ))}
        </div>
      </>
    ),
    projects: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Selected Projects & Open Source' : '代表项目与开源'}</h2>
        {d.projects.map((pr, i) => (
          <div key={i} className={styles.t6__row}>
            <div className={styles.t6__yr}>{pr.period ?? ''}</div>
            <div>
              <b>{text(pr.name)}</b>
              {pr.stack ? <span className={styles.t6__rowMeta}>{pr.stack}</span> : null}
              <p className={styles.t6__rowDesc}>{text(pr.desc)}</p>
            </div>
          </div>
        ))}
      </>
    ),
    awards: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Honors & Awards' : '荣誉与奖项'}</h2>
        {(d.awards ?? []).map((a, i) => (
          <div key={i} className={styles.t6__row}>
            <div className={styles.t6__yr}>{a.year}</div>
            <div>
              <b>{text(a.title)}</b>
            </div>
          </div>
        ))}
      </>
    ),
    skills: (
      <>
        <h2 className={styles.t6__h2}>{lang === 'en' ? 'Skills & Languages' : '技能与语言'}</h2>
        <div className={styles.t6__inline}>
          {skillGroups.map((group, i) => (
            <div key={i}>
              <span className={styles.t6__inlineLbl}>{group.label}</span>
              <span>{group.items.join(', ')}</span>
            </div>
          ))}
          {plan.order.includes('languages') && d.languages && d.languages.length > 0 ? (
            <div>
              <span className={styles.t6__inlineLbl}>{lang === 'en' ? 'Languages' : '语言'}</span>
              <span>{d.languages.map((lg) => `${text(lg.name)} (${text(lg.level)})`).join(', ')}</span>
            </div>
          ) : null}
          {plan.order.includes('interests') && interests.length > 0 ? (
            <div>
              <span className={styles.t6__inlineLbl}>{lang === 'en' ? 'Interests' : '兴趣'}</span>
              <span>{interests.join(', ')}</span>
            </div>
          ) : null}
        </div>
      </>
    ),
  };

  return (
    <TemplatePage className={styles.t6} accent={accent} density={plan.density}>
      <header className={styles.t6__head}>
        <div>
          <ResumeName as={nameHeading} className={styles.t6__name}>
            {text(d.name)}
            {altName && lang === 'zh' ? <span className={styles.t6__nameEn}>{altName}</span> : null}
          </ResumeName>
          <div className={styles.t6__addr}>
            {d.contact.location ? <span>{text(d.contact.location)}</span> : null}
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
        </div>
        {d.photoUrl ? (
          <div className={styles.t6__photo} data-photo-slot>
            <img src={d.photoUrl} alt="" width={200} height={266} decoding="async" />
            {slots?.photo}
          </div>
        ) : slots?.photo ? (
          <div className={styles.t6__photo} data-photo-slot>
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
