import { pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ReactNode } from 'react';

import { sectionLabel } from './kit/labels';
import type { SectionKind } from './kit/plan';
import { createResumeView } from './kit/view';
import type { TemplateSlots } from './registry';
import styles from './t7-corporate.module.css';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';

export type T7Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

/** 中文商务风：深色页头 + 照片/首字占位 + 教育前置（plan 决定）+ 紧凑单栏。 */
export default function T7Corporate({ resume, lang, accent, slots, nameHeading }: T7Props) {
  const { d, plan, text, list, skillGroups, interests } = createResumeView(resume, 't7-corporate', lang);
  const altLanguage: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLanguage) as string;
  const monogram = text(d.name).trim().slice(0, 1);

  function renderSection(kind: SectionKind): ReactNode {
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
              <div key={index} className={styles.projRow}>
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
              <div key={index} className={styles.eduRow}>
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
      case 'skills':
        return (
          <div className={styles.skillGrid}>
            {skillGroups.map((group, index) => (
              <div key={index} className={styles.skillGroup}>
                <div className={styles.skillLabel}>{group.label}</div>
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
          <div className={styles.inlineList}>
            {(d.languages ?? []).map((item, index) => (
              <span key={index}>
                {text(item.name)} · {text(item.level)}
              </span>
            ))}
          </div>
        );
      case 'awards':
        return (
          <div className={styles.inlineList}>
            {(d.awards ?? []).map((item, index) => (
              <span key={index}>
                {item.year} {text(item.title)}
              </span>
            ))}
          </div>
        );
      case 'interests':
        return (
          <div className={styles.inlineList}>
            {interests.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        );
      case 'publications':
        return null;
    }
  }

  return (
    <TemplatePage className={styles.t7} accent={accent} density={plan.density}>
      <header className={styles.band}>
        <div className={styles.identity}>
          <ResumeName as={nameHeading} className={styles.name}>
            {text(d.name)}
            {altName ? <span className={styles.nameAlt}>{altName}</span> : null}
          </ResumeName>
          <div className={styles.title}>{text(d.title)}</div>
          <div className={styles.contact}>
            {d.contact.location ? <span>{text(d.contact.location)}</span> : null}
            {d.contact.phone ? <span>{d.contact.phone}</span> : null}
            {d.contact.email ? <span>{d.contact.email}</span> : null}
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
            {d.photoUrl ? <img src={d.photoUrl} alt="" width={92} height={122} decoding="async" /> : null}
            {slots?.photo}
          </div>
        ) : (
          <div className={styles.monogram} aria-hidden>
            {monogram}
          </div>
        )}
      </header>

      <div className={styles.body}>
        {plan.order.map((kind) => (
          <section key={kind} className={styles.section}>
            <h2 className={styles.h2}>{sectionLabel(kind, lang)}</h2>
            {renderSection(kind)}
          </section>
        ))}
      </div>
    </TemplatePage>
  );
}
