import { pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import type { ReactNode } from 'react';

import { sectionLabel } from './kit/labels';
import type { SectionKind } from './kit/plan';
import { createResumeView } from './kit/view';
import type { TemplateSlots } from './registry';
import styles from './t8-ats.module.css';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';

export type T8Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

/** 极简单栏：无照片、无图形、纯文本层级，面向机筛与海投。 */
export default function T8Ats({ resume, lang, accent, nameHeading }: T8Props) {
  const { d, plan, text, list, skillGroups, interests } = createResumeView(resume, 't8-ats', lang);
  const altLanguage: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLanguage) as string;

  function renderSection(kind: SectionKind): ReactNode {
    switch (kind) {
      case 'summary':
        return <p className={styles.summary}>{text(d.summary)}</p>;
      case 'experience':
        return (
          <div className={styles.stack}>
            {d.experience.map((item, index) => (
              <div key={index}>
                <div className={styles.rowHead}>
                  <div>
                    <b>{text(item.role)}</b>
                    <span className={styles.org}> · {text(item.org)}</span>
                    {item.location ? <span className={styles.meta}> · {text(item.location)}</span> : null}
                  </div>
                  <span className={styles.period}>{item.period}</span>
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
                    {item.stack ? <span className={styles.meta}> · {item.stack}</span> : null}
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
                    <span className={styles.org}> · {text(item.degree)}</span>
                  </div>
                  <span className={styles.period}>{item.period}</span>
                </div>
                {item.detail ? <div className={styles.desc}>{text(item.detail)}</div> : null}
              </div>
            ))}
          </div>
        );
      case 'skills':
        return (
          <div className={styles.inlineGroups}>
            {skillGroups.map((group, index) => (
              <div key={index}>
                <b>{group.label}:</b> {group.items.join(', ')}
              </div>
            ))}
          </div>
        );
      case 'languages':
        return (
          <div className={styles.inlineGroups}>
            {(d.languages ?? []).map((item, index) => (
              <div key={index}>
                <b>{text(item.name)}:</b> {text(item.level)}
              </div>
            ))}
          </div>
        );
      case 'awards':
        return (
          <div className={styles.inlineGroups}>
            {(d.awards ?? []).map((item, index) => (
              <div key={index}>
                {item.year} · {text(item.title)}
              </div>
            ))}
          </div>
        );
      case 'interests':
        return <p className={styles.summary}>{interests.join(', ')}</p>;
      case 'publications':
        return null;
    }
  }

  return (
    <TemplatePage className={styles.t8} accent={accent} density={plan.density}>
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
