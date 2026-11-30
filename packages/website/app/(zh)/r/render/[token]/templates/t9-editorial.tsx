import { pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ReactNode } from 'react';

import { sectionLabel } from './kit/labels';
import type { SectionKind } from './kit/plan';
import { createResumeView } from './kit/view';
import type { TemplateSlots } from './registry';
import styles from './t9-editorial.module.css';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';

export type T9Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

/** 杂志编辑风：大衬线姓名、不对称双栏、章节编号、引言式摘要。 */
export default function T9Editorial({ resume, lang, accent, slots, nameHeading }: T9Props) {
  const { d, plan, text, list, skillGroups, interests } = createResumeView(resume, 't9-editorial', lang);
  const altLanguage: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLanguage) as string;

  function renderMain(kind: SectionKind): ReactNode {
    switch (kind) {
      case 'summary':
        return <p className={styles.lead}>{text(d.summary)}</p>;
      case 'experience':
        return (
          <div className={styles.stack}>
            {d.experience.map((item, index) => (
              <div key={index} className={styles.expRow}>
                <div className={styles.rowHead}>
                  <div>
                    <b className={styles.role}>{text(item.role)}</b>
                    <span className={styles.org}>{text(item.org)}</span>
                  </div>
                  <span className={styles.period}>
                    {item.period}
                    {item.location ? ` · ${text(item.location)}` : ''}
                  </span>
                </div>
                <ul className={styles.bullets}>
                  {list(item.bullets).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      case 'projects':
        return (
          <div className={styles.stack}>
            {d.projects.map((item, index) => (
              <div key={index}>
                <div className={styles.rowHead}>
                  <div>
                    <b>{text(item.name)}</b>
                    {item.stack ? <span className={styles.stackText}>{item.stack}</span> : null}
                  </div>
                  {item.period ? <span className={styles.period}>{item.period}</span> : null}
                </div>
                <p className={styles.desc}>{text(item.desc)}</p>
              </div>
            ))}
          </div>
        );
      case 'education':
        return (
          <div className={styles.stack}>
            {d.education.map((item, index) => (
              <div key={index}>
                <div className={styles.rowHead}>
                  <div>
                    <b>{text(item.school)}</b>
                    <span className={styles.org}>{text(item.degree)}</span>
                  </div>
                  <span className={styles.period}>{item.period}</span>
                </div>
                {item.detail ? <div className={styles.detail}>{text(item.detail)}</div> : null}
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  }

  function renderAside(kind: SectionKind): ReactNode {
    switch (kind) {
      case 'skills':
        return (
          <div className={styles.skillGroups}>
            {skillGroups.map((group, index) => (
              <div key={index}>
                <div className={styles.groupLabel}>{group.label}</div>
                <div className={styles.groupItems}>{group.items.join(' · ')}</div>
              </div>
            ))}
          </div>
        );
      case 'languages':
        return (
          <div className={styles.sideList}>
            {(d.languages ?? []).map((item, index) => (
              <div key={index}>
                <span>{text(item.name)}</span>
                <span className={styles.sideMeta}>{text(item.level)}</span>
              </div>
            ))}
          </div>
        );
      case 'awards':
        return (
          <div className={styles.sideList}>
            {(d.awards ?? []).map((item, index) => (
              <div key={index}>
                <span>{text(item.title)}</span>
                <span className={styles.sideMeta}>{item.year}</span>
              </div>
            ))}
          </div>
        );
      case 'interests':
        return <div className={styles.groupItems}>{interests.join(' · ')}</div>;
      default:
        return null;
    }
  }

  return (
    <TemplatePage className={styles.t9} accent={accent} density={plan.density}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <ResumeName as={nameHeading} className={styles.name}>
            {text(d.name)}
          </ResumeName>
          {altName ? <div className={styles.nameAlt}>{altName}</div> : null}
          <div className={styles.title}>{text(d.title)}</div>
          {d.tagline ? <p className={styles.tagline}>{text(d.tagline)}</p> : null}
          <div className={styles.contact}>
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
        {d.photoUrl || slots?.photo ? (
          <div className={styles.photo} data-photo-slot>
            {d.photoUrl ? <img src={d.photoUrl} alt="" width={84} height={84} decoding="async" /> : null}
            {slots?.photo}
          </div>
        ) : null}
      </header>

      <div className={plan.aside.length > 0 ? styles.grid : `${styles.grid} ${styles.gridSolo}`}>
        <main className={styles.main}>
          {plan.order.map((kind, index) => (
            <section key={kind} className={styles.section}>
              <h2 className={styles.h2}>
                <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
                {sectionLabel(kind, lang)}
              </h2>
              {renderMain(kind)}
            </section>
          ))}
        </main>
        {plan.aside.length > 0 ? (
          <aside className={styles.aside}>
            {plan.aside.map((kind) => (
              <section key={kind} className={styles.asideSection}>
                <h3 className={styles.asideH}>{sectionLabel(kind, lang)}</h3>
                {renderAside(kind)}
              </section>
            ))}
          </aside>
        ) : null}
      </div>
    </TemplatePage>
  );
}
