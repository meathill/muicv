import { pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ReactNode } from 'react';

import { sectionLabel } from './kit/labels';
import type { SectionKind } from './kit/plan';
import { createResumeView } from './kit/view';
import type { TemplateSlots } from './registry';
import styles from './t12-executive.module.css';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';

export type T12Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

/** 高管衬线：左对齐大衬线姓名、Executive Summary 前置、窄日期栏、无照片、两页友好。 */
export default function T12Executive({ resume, lang, accent, nameHeading }: T12Props) {
  const { d, plan, text, list, skillGroups, interests } = createResumeView(resume, 't12-executive', lang);
  const altLanguage: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLanguage) as string;

  function renderSection(kind: SectionKind): ReactNode {
    switch (kind) {
      case 'summary':
        return <p className={styles.lead}>{text(d.summary)}</p>;
      case 'experience':
        return (
          <div className={styles.stack}>
            {d.experience.map((item, index) => (
              <div key={index} className={styles.railRow}>
                <div className={styles.rail}>
                  {item.period}
                  {item.location ? <span className={styles.railMeta}>{text(item.location)}</span> : null}
                </div>
                <div>
                  <div className={styles.rowHead}>
                    <b className={styles.role}>{text(item.role)}</b>
                    <span className={styles.org}>{text(item.org)}</span>
                  </div>
                  <ul className={styles.bullets}>
                    {list(item.bullets).map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        );
      case 'projects':
        return (
          <div className={styles.stack}>
            {d.projects.map((item, index) => (
              <div key={index} className={styles.railRow}>
                <div className={styles.rail}>{item.period ?? ''}</div>
                <div>
                  <div>
                    <b>{text(item.name)}</b>
                    {item.stack ? <span className={styles.stackText}>{item.stack}</span> : null}
                  </div>
                  <p className={styles.desc}>{text(item.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        );
      case 'education':
        return (
          <div className={styles.stack}>
            {d.education.map((item, index) => (
              <div key={index} className={styles.railRow}>
                <div className={styles.rail}>{item.period}</div>
                <div>
                  <div>
                    <b>{text(item.school)}</b>
                    <span className={styles.org}>{text(item.degree)}</span>
                  </div>
                  {item.detail ? <div className={styles.detail}>{text(item.detail)}</div> : null}
                </div>
              </div>
            ))}
          </div>
        );
      case 'skills':
        return (
          <div className={styles.inlineGroups}>
            {skillGroups.map((group, index) => (
              <div key={index}>
                <b>{group.label}</b>
                <span>{group.items.join(' · ')}</span>
              </div>
            ))}
          </div>
        );
      case 'languages':
        return (
          <div className={styles.inlineGroups}>
            {(d.languages ?? []).map((item, index) => (
              <div key={index}>
                <b>{text(item.name)}</b>
                <span>{text(item.level)}</span>
              </div>
            ))}
          </div>
        );
      case 'awards':
        return (
          <div className={styles.inlineGroups}>
            {(d.awards ?? []).map((item, index) => (
              <div key={index}>
                <b>{item.year}</b>
                <span>{text(item.title)}</span>
              </div>
            ))}
          </div>
        );
      case 'interests':
        return <p className={styles.lead}>{interests.join(' · ')}</p>;
      case 'publications':
        return null;
    }
  }

  return (
    <TemplatePage className={styles.t12} accent={accent} density={plan.density}>
      <header className={styles.header}>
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
      </header>

      {plan.order.map((kind) => (
        <section key={kind} className={styles.section}>
          <h2 className={styles.h2}>{sectionLabel(kind, lang)}</h2>
          {renderSection(kind)}
        </section>
      ))}
    </TemplatePage>
  );
}
