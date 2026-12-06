'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import styles from './inquiry.module.css';

type Fields = {
  name: string;
  email: string;
  organisation: string;
  discipline: string;
  budget: string;
  message: string;
};

const initial: Fields = {
  name: '',
  email: '',
  organisation: '',
  discipline: '',
  budget: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

function validate(values: Fields): Partial<Record<keyof Fields, string>> {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your full name (2 characters minimum).';
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address, e.g. name@studio.com.';
  if (!values.discipline) errors.discipline = 'Select the discipline that best fits the brief.';
  if (values.message.trim().length < 20) errors.message = 'Describe the brief in at least 20 characters.';
  return errors;
}

const fieldOrder: (keyof Fields)[] = ['name', 'email', 'organisation', 'discipline', 'budget', 'message'];

export default function InquiryForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [reference, setReference] = useState<string | null>(null);

  const update = (field: keyof Fields, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) {
      const nextErrors = validate(next);
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
  };

  const onBlur = (field: keyof Fields) => {
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = fieldOrder.find((field) => nextErrors[field]);
    if (firstError) {
      document.getElementById(`inq-${firstError}`)?.focus();
      return;
    }
    const serial = Math.floor(Math.random() * 9000) + 1000;
    setReference(`MB-${new Date().getFullYear()}-${serial}`);
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setReference(null);
  };

  if (reference) {
    return (
      <div className={styles.success} role="status">
        <span className="lbl accent">// BRIEF RECEIVED</span>
        <p className={styles.successRef}>{reference}</p>
        <h3 className={styles.successTitle}>Brief logged. A partner will respond.</h3>
        <p className={styles.successText}>
          Your enquiry is queued with the Oslo studio and will be read by a partner within two
          working days. Drawing sets and site visits are scheduled after the first call.
        </p>
        <dl className={styles.summary}>
          <div>
            <dt>CONTACT</dt>
            <dd>{values.name}</dd>
          </div>
          <div>
            <dt>EMAIL</dt>
            <dd>{values.email}</dd>
          </div>
          <div>
            <dt>DISCIPLINE</dt>
            <dd>{values.discipline}</dd>
          </div>
          <div>
            <dt>BUDGET BAND</dt>
            <dd>{values.budget || 'To be discussed'}</dd>
          </div>
        </dl>
        <button type="button" className="btn" onClick={reset}>
          Submit another brief
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby="inquiry-heading">
      <div className={styles.formHead}>
        <span className="lbl accent">// PROJECT INQUIRY</span>
        <span className="monoSm muted">REQUIRED FIELDS MARKED *</span>
      </div>

      <div className={styles.fields}>
        <div className="field">
          <label htmlFor="inq-name">Name *</label>
          <input
            id="inq-name"
            name="name"
            className="input"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            onBlur={() => onBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'inq-name-error' : undefined}
            autoComplete="name"
            placeholder="Ingrid Halvorsen"
          />
          {errors.name ? (
            <span className="fieldError" id="inq-name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="inq-email">Email *</label>
          <input
            id="inq-email"
            name="email"
            type="email"
            className="input"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            onBlur={() => onBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'inq-email-error' : undefined}
            autoComplete="email"
            placeholder="name@studio.com"
          />
          {errors.email ? (
            <span className="fieldError" id="inq-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="inq-organisation">Organisation</label>
          <input
            id="inq-organisation"
            name="organisation"
            className="input"
            value={values.organisation}
            onChange={(event) => update('organisation', event.target.value)}
            autoComplete="organization"
            placeholder="Client or institution"
          />
        </div>

        <div className="field">
          <label htmlFor="inq-discipline">Discipline *</label>
          <select
            id="inq-discipline"
            name="discipline"
            className="select"
            value={values.discipline}
            onChange={(event) => update('discipline', event.target.value)}
            onBlur={() => onBlur('discipline')}
            aria-invalid={Boolean(errors.discipline)}
            aria-describedby={errors.discipline ? 'inq-discipline-error' : undefined}
          >
            <option value="">Select a scope</option>
            <option value="New building">New building</option>
            <option value="Adaptive reuse">Adaptive reuse</option>
            <option value="Structural / massing study">Structural / massing study</option>
            <option value="Interior spatial systems">Interior spatial systems</option>
            <option value="Material research">Material research</option>
            <option value="Competition">Competition</option>
          </select>
          {errors.discipline ? (
            <span className="fieldError" id="inq-discipline-error">
              {errors.discipline}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="inq-budget">Construction budget</label>
          <select
            id="inq-budget"
            name="budget"
            className="select"
            value={values.budget}
            onChange={(event) => update('budget', event.target.value)}
          >
            <option value="">Select a band</option>
            <option value="Under €2M">Under €2M</option>
            <option value="€2M – €8M">€2M – €8M</option>
            <option value="€8M – €25M">€8M – €25M</option>
            <option value="Above €25M">Above €25M</option>
            <option value="Not yet defined">Not yet defined</option>
          </select>
        </div>

        <div className={`field ${styles.full}`}>
          <label htmlFor="inq-message">Brief *</label>
          <textarea
            id="inq-message"
            name="message"
            className="textarea"
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            onBlur={() => onBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'inq-message-error' : 'inq-message-hint'}
            maxLength={600}
            placeholder="Site, programme, area, timeline and the structural question you want the building to answer."
          />
          <div className={styles.fieldFoot}>
            {errors.message ? (
              <span className="fieldError" id="inq-message-error">
                {errors.message}
              </span>
            ) : (
              <span className={styles.hint} id="inq-message-hint">
                Minimum 20 characters. 600 maximum.
              </span>
            )}
            <span className={styles.counter}>{values.message.length} / 600</span>
          </div>
        </div>
      </div>

      <div className={styles.formFoot}>
        <p>
          Sending a brief does not create a contract. Drawings and fees are issued after a site
          review.
        </p>
        <button type="submit" className={`btn ${styles.submit}`}>
          Transmit brief <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
