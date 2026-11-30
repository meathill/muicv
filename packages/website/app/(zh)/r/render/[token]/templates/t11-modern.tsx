import { pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ReactNode } from 'react';

import { sectionLabel } from './kit/labels';
import type { SectionKind } from './kit/plan';
import { createResumeView } from './kit/view';
import type { TemplateSlots } from './registry';
import styles from './t11-modern.module.css';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';

export type T11Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

/** 现代双栏：左主栏 + 浅色右栏，强调色竖条，适合通用互联网岗位。 */
export default function T11Modern({ resume, lang, accent, slots, nameHeading }: T11Props) {
  const { d, plan, text, list, skillGroups, interests } = createResumeView(resume, 't11-modern', lang);
  const altLanguage: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLanguage) as string;

  function renderMain(kind: SectionKind): ReactNode {
    switch (kind) {
      case 'summary':
        return <p className={styles.summary}>{text(d.summary)}</p>;
      case 'experience':
        return (
          <div className={styles.stack}>
            {d.experience.map((item, index) => (
              <div key={index} className={styles.expRow}>
                <div className={styles.rowHead}>
                  <div>
                    <b>{text(item.role)}</b>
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
                <div className={styles.chips}>
                  {group.items.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>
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
    <TemplatePage className={styles.t11} accent={accent} density={plan.density}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <ResumeName as={nameHeading} className={styles.name}>
            {text(d.name)}
            {altName ? <span className={styles.nameAlt}>{altName}</span> : null}
          </ResumeName>
          <div className={styles.title}>{text(d.title)}</div>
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
            {d.photoUrl ? <img src={d.photoUrl} alt="" width={76} height={76} decoding="async" /> : null}
            {slots?.photo}
          </div>
        ) : null}
      </header>

      <div className={plan.aside.length > 0 ? styles.grid : `${styles.grid} ${styles.gridSolo}`}>
        <main className={styles.main}>
          {plan.order.map((kind) => (
            <section key={kind} className={styles.section}>
              <h2 className={styles.h2}>{sectionLabel(kind, lang)}</h2>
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
