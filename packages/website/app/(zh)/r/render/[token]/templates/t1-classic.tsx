import { getSkillGroups, pickLang, type TemplateLang, type TemplateResumeData } from '@muicv/shared';
import { Fragment, type ReactNode } from 'react';
import { planResumeLayout } from './kit/plan';
import type { TemplateSlots } from './registry';
import { type NameHeading, ResumeName, TemplatePage } from './template-helpers';
import styles from './templates.module.css';

export type T1Props = {
  resume: TemplateResumeData;
  lang: TemplateLang;
  accent?: string | undefined;
  slots?: TemplateSlots | undefined;
  nameHeading?: NameHeading | undefined;
};

type Block = 'summary' | 'experience' | 'projects' | 'education' | 'bottom';

function blockOf(kind: string): Block {
  if (kind === 'summary' || kind === 'experience' || kind === 'projects' || kind === 'education') return kind;
  return 'bottom';
}

export default function T1Classic({ resume, lang, accent, slots, nameHeading }: T1Props) {
  const d = resume;
  const p = <T,>(node: Parameters<typeof pickLang<T>>[0]) => pickLang<T>(node, lang) as T;
  const text = (node: Parameters<typeof pickLang<string>>[0]) => pickLang(node, lang) as string;
  const altLang: TemplateLang = lang === 'zh' ? 'en' : 'zh';
  const altName = pickLang(d.name, altLang) as string;
  const plan = planResumeLayout(d, 't1-classic', lang);
  const skillItems = getSkillGroups(d, lang).flatMap((group) => group.items);
  const interestsRaw = pickLang<string[]>(d.interests, lang);
  const interests = Array.isArray(interestsRaw) ? interestsRaw : [];
  // 复合底部区块：技能 + 语言/荣誉/兴趣。plan.order 里这些 kind 都归到同一个 block。
  const hasSkills = plan.order.includes('skills');
  const hasLangAwards =
    plan.order.includes('languages') || plan.order.includes('awards') || plan.order.includes('interests');
  const blocks: Block[] = [];
  for (const kind of plan.order) {
    const block = blockOf(kind);
    if (!blocks.includes(block)) blocks.push(block);
  }

  const content: Record<Block, ReactNode> = {
    summary: (
      <section className={styles.t1__section}>
        <h2 className={styles.t1__h2}>{lang === 'en' ? 'Profile' : '个人简介'}</h2>
        <p className={styles.t1__summary}>{text(d.summary)}</p>
      </section>
    ),
    experience: (
      <section className={styles.t1__section}>
        <h2 className={styles.t1__h2}>{lang === 'en' ? 'Experience' : '工作经历'}</h2>
        <div className={styles.t1__exp}>
          {d.experience.map((e, i) => (
            <div key={i} className={styles.t1__expRow}>
              <div className={styles.t1__expDate}>
                {e.period}
                {e.location ? (
                  <>
                    <br />
                    {text(e.location)}
                  </>
                ) : null}
              </div>
              <div className={styles.t1__expBody}>
                <div className={styles.t1__expHead}>
                  <div>
                    <span className={styles.t1__expRole}>{text(e.role)}</span>
                    <span className={styles.t1__expOrg}> · {text(e.org)}</span>
                  </div>
                </div>
                <ul>
                  {p<string[]>(e.bullets).map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    education: (
      <section className={styles.t1__section}>
        <h2 className={styles.t1__h2}>{lang === 'en' ? 'Education' : '教育背景'}</h2>
        <div className={styles.t1__edu}>
          {d.education.map((e, i) => (
            <div key={i} className={styles.t1__eduRow}>
              <span className={styles.t1__expDate}>{e.period}</span>
              <div>
                <b>{text(e.school)}</b>
                <span className={styles.t1__eduDeg}> · {text(e.degree)}</span>
                {e.detail ? <div className={styles.t1__eduDetail}>{text(e.detail)}</div> : null}
              </div>
              <span />
            </div>
          ))}
        </div>
      </section>
    ),
    projects: (
      <section className={styles.t1__section}>
        <h2 className={styles.t1__h2}>{lang === 'en' ? 'Selected Projects' : '代表项目'}</h2>
        <div className={styles.t1__projects}>
          {d.projects.map((pr, i) => (
            <div key={i} className={styles.t1__projRow}>
              <span className={styles.t1__projMeta}>{pr.period ?? ''}</span>
              <div>
                <b>{text(pr.name)}</b>
                {pr.stack ? <span className={styles.t1__projStack}>{pr.stack}</span> : null}
                <p className={styles.t1__projDesc}>{text(pr.desc)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    bottom: (
      <section className={`${styles.t1__section} ${styles.t1__bottom}`}>
        {hasSkills ? (
          <div>
            <h2 className={`${styles.t1__h2} ${styles.t1__h2Left}`}>{lang === 'en' ? 'Skills' : '技能'}</h2>
            <div className={styles.t1__chips}>
              {skillItems.map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
          </div>
        ) : null}
        {hasLangAwards ? (
          <div>
            <h2 className={`${styles.t1__h2} ${styles.t1__h2Left}`}>
              {lang === 'en' ? 'Languages & Awards' : '语言 & 荣誉'}
            </h2>
            <div className={styles.t1__lang}>
              {(plan.order.includes('languages') ? (d.languages ?? []) : []).map((lg, i) => (
                <div key={i}>
                  <span>{text(lg.name)}</span>
                  <span className={styles.t1__lvl}>{text(lg.level)}</span>
                </div>
              ))}
              {plan.order.includes('awards') && d.awards && d.awards.length > 0 ? (
                <div className={styles.t1__awards}>{d.awards.map((a) => `${a.year} ${text(a.title)}`).join(' · ')}</div>
              ) : null}
              {plan.order.includes('interests') && interests.length > 0 ? (
                <div className={styles.t1__awards}>{interests.join(' · ')}</div>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
    ),
  };

  return (
    <TemplatePage className={styles.t1} accent={accent} density={plan.density}>
      <header className={styles.t1__head}>
        {d.photoUrl ? (
          <div className={styles.t1__photo} data-photo-slot>
            <img src={d.photoUrl} alt="" width={200} height={266} decoding="async" />
            {slots?.photo}
          </div>
        ) : slots?.photo ? (
          <div className={styles.t1__photo} data-photo-slot>
            {slots.photo}
          </div>
        ) : null}
        <ResumeName as={nameHeading} className={styles.t1__name}>
          {text(d.name)}
          {altName ? <span className={lang === 'zh' ? styles.t1__nameEn : styles.t1__nameZhAlt}>{altName}</span> : null}
        </ResumeName>
        <div className={styles.t1__title}>{text(d.title)}</div>
        <div className={styles.t1__contact}>
          {d.contact.location ? <span>{text(d.contact.location)}</span> : null}
          {d.contact.email ? (
            <>
              <span className={styles.t1__contactDot} />
              <span>{d.contact.email}</span>
            </>
          ) : null}
          {d.contact.phone ? (
            <>
              <span className={styles.t1__contactDot} />
              <span>{d.contact.phone}</span>
            </>
          ) : null}
          {d.contact.web ? (
            <>
              <span className={styles.t1__contactDot} />
              <span>{d.contact.web}</span>
            </>
          ) : null}
          {d.contact.github ? (
            <>
              <span className={styles.t1__contactDot} />
              <span>{d.contact.github}</span>
            </>
          ) : null}
          {(d.contact.links ?? []).map((link) => (
            <Fragment key={link.url}>
              <span className={styles.t1__contactDot} />
              <span title={link.label}>{link.url}</span>
            </Fragment>
          ))}
        </div>
      </header>

      {blocks.map((block) => (
        <Fragment key={block}>{content[block]}</Fragment>
      ))}
    </TemplatePage>
  );
}
