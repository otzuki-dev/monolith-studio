import type { Metadata } from 'next';
import InquiryForm from '@/components/InquiryForm';
import { practice } from '@/lib/data';
import styles from './practice.module.css';

export const metadata: Metadata = {
  title: '04 Practice / Index',
  description:
    'MONOLITH practice index: studio statement, disciplines, delivery process, awards, press, team, offices and project inquiry.',
};

export default function PracticePage() {
  return (
    <main className={styles.page}>
      <div className={styles.pageBar}>
        <div className={styles.pageBarLeft}>
          <span className="plus">+</span>
          <span className="lbl">04 PRACTICE / INDEX</span>
          <span className="monoSm muted">EST. 2009</span>
        </div>
        <div className={styles.pageBarRight}>
          <span className="monoSm muted">OSLO — KYOTO — ZURICH</span>
          <span className={styles.pageBarTag}>24 STAFF // 31 BUILT</span>
        </div>
      </div>

      <section className={styles.intro} aria-labelledby="practice-title">
        <div className={styles.introMain}>
          <span className="lbl accent">+ PRACTICE STATEMENT // VOL_09</span>
          <h1 className={styles.title} id="practice-title">
            Practice / Index
          </h1>
          <p className={styles.statement}>{practice.statement}</p>
          <p className={styles.statementSub}>{practice.statementSecondary}</p>
        </div>
        <div className={styles.introSide}>
          <dl className={styles.facts}>
            {practice.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.brandPanel} aria-hidden="true">
            <span className={styles.brandGlyph}>M</span>
            <span className={styles.brandPanelMeta}>
              MMXXVI <i /> 59°54&apos;40&quot;N <i /> 10°45&apos;12&quot;E
            </span>
            <span className={styles.brandPanelFoot}>SPATIAL &amp; ARCHITECTURAL PRACTICE // VOL_09</span>
          </div>
        </div>
      </section>

      <section className={styles.disciplines} aria-labelledby="disciplines-heading">
        <div className={styles.sectionHead}>
          <h2 id="disciplines-heading" className={styles.h2}>
            Disciplines
          </h2>
          <span className="monoSm muted">05 TRACKS // ONE INSTRUMENT</span>
        </div>
        <ul className={styles.disciplineList}>
          {practice.disciplines.map((item) => (
            <li key={item.code}>
              <span className={styles.disciplineCode}>{item.code}</span>
              <span className={styles.disciplineName}>{item.name}</span>
              <span className={styles.disciplineText}>{item.text}</span>
              <span className={styles.disciplineMark} aria-hidden="true">
                +
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.process} aria-labelledby="process-heading">
        <div className={styles.sectionHead}>
          <h2 id="process-heading" className={styles.h2}>
            Process
          </h2>
          <span className="monoSm muted">FOUR STAGES // SITE TO HANDOVER</span>
        </div>
        <ol className={styles.steps}>
          {practice.process.map((step) => (
            <li key={step.step}>
              <span className={styles.stepNumber}>{step.step}</span>
              <h3 className={styles.stepName}>{step.name}</h3>
              <p>{step.text}</p>
              <span className={styles.stepOutput}>{step.output}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.records}>
        <section className={styles.awards} aria-labelledby="awards-heading">
          <div className={styles.sectionHead}>
            <h2 id="awards-heading" className={styles.h2}>
              Selected Awards
            </h2>
            <span className="monoSm muted">2021 — 2024</span>
          </div>
          <ul className={styles.awardList}>
            {practice.awards.map((award) => (
              <li key={`${award.year}-${award.title}`}>
                <span className={styles.awardYear}>{award.year}</span>
                <span className={styles.awardBody}>
                  <b>{award.title}</b>
                  <span>{award.project}</span>
                </span>
                <span className={styles.awardResult}>{award.result}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.press} aria-labelledby="press-heading">
          <div className={styles.sectionHead}>
            <h2 id="press-heading" className={styles.h2}>
              Press
            </h2>
            <span className="monoSm muted">SELECTED PRINT &amp; ONLINE</span>
          </div>
          <ul className={styles.pressList}>
            {practice.press.map((item) => (
              <li key={`${item.outlet}-${item.title}`}>
                <span className={styles.pressYear}>{item.year}</span>
                <span className={styles.pressOutlet}>{item.outlet}</span>
                <span className={styles.pressTitle}>{item.title}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={styles.team} id="team" aria-labelledby="team-heading">
        <div className={styles.sectionHead}>
          <h2 id="team-heading" className={styles.h2}>
            Team
          </h2>
          <span className="monoSm muted">06 OF 24 // PARTNERS &amp; ASSOCIATES</span>
        </div>
        <div className={styles.teamGrid}>
          {practice.team.map((person) => (
            <article key={person.initials} className={styles.person}>
              <span className={styles.monogram} aria-hidden="true">
                {person.initials}
              </span>
              <div>
                <h3 className={styles.personName}>{person.name}</h3>
                <p className={styles.personRole}>{person.role}</p>
                <span className={styles.personSince}>SINCE {person.years}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.offices} aria-labelledby="offices-heading">
        <div className={styles.sectionHead}>
          <h2 id="offices-heading" className={styles.h2}>
            Office Data
          </h2>
          <span className="monoSm muted">03 ACTIVE STUDIOS // CET · JST</span>
        </div>
        <div className={styles.officeGrid}>
          {practice.offices.map((office, index) => (
            <article key={office.code} className={styles.office}>
              <div className={styles.officeTop}>
                <span className="lbl accent">{office.code}</span>
                <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="var(--diagram-line)" aria-hidden="true">
                  <circle cx="16" cy="16" r="9" />
                  <line x1="16" y1="3" x2="16" y2="12" />
                  <line x1="16" y1="20" x2="16" y2="29" />
                  <line x1="3" y1="16" x2="12" y2="16" />
                  <line x1="20" y1="16" x2="29" y2="16" />
                  <rect
                    x="14"
                    y="14"
                    width="4"
                    height="4"
                    fill="var(--diagram-accent)"
                    stroke="none"
                    style={{ transform: `rotate(${index * 12}deg)`, transformOrigin: '16px 16px' }}
                  />
                </svg>
              </div>
              <h3 className={styles.officeCity}>{office.city}</h3>
              <address className={styles.officeAddress}>{office.address}</address>
              <dl className={styles.officeMeta}>
                <div>
                  <dt>COORDINATES</dt>
                  <dd>{office.coords}</dd>
                </div>
                <div>
                  <dt>TELEPHONE</dt>
                  <dd>
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>HOURS</dt>
                  <dd>{office.hours}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.inquiry} id="inquiry" aria-labelledby="inquiry-heading">
        <div className={styles.inquiryIntro}>
          <span className="lbl accent">// INQUIRE / BRIEF</span>
          <h2 id="inquiry-heading" className={styles.inquiryTitle}>
            Send us the site, the problem and the constraint.
          </h2>
          <p className={styles.inquiryText}>
            We take on six projects a year. The most useful first message describes the site, the
            required floor area, the budget band and the one structural or spatial question the
            building has to answer. A partner reads every brief.
          </p>
          <dl className={styles.contactList}>
            <div>
              <dt>GENERAL &amp; BRIEFS</dt>
              <dd>
                <a href={`mailto:${practice.contact.email}`}>{practice.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>TELEPHONE</dt>
              <dd>
                <a href={`tel:${practice.contact.phone.replace(/\s/g, '')}`}>{practice.contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>PRESS</dt>
              <dd>
                <a href={`mailto:${practice.contact.press}`}>{practice.contact.press}</a>
              </dd>
            </div>
            <div>
              <dt>RESPONSE</dt>
              <dd>Within 2 working days</dd>
            </div>
          </dl>
          <ul className={styles.inquiryList}>
            <li>Site address and cadastral reference</li>
            <li>Target floor area and programme</li>
            <li>Budget band and procurement route</li>
            <li>Planning status and known constraints</li>
          </ul>
        </div>
        <InquiryForm />
      </section>
    </main>
  );
}
