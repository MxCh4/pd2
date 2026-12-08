import { useState } from 'react';
import validateContactForm from './contactValidation';

const initialFormData = {
  firstName: '',
  lastName: '',
  email: '',
  question: '',
};

function ContactSection() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousFormData) => ({
      ...previousFormData,
      [name]: value,
    }));
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: '',
    }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateContactForm(formData);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Kontakt</h2>
      <p>Masz jakies pytanie? Napisz śmiało!</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="contact-first-name">Imię:</label>
        <input
          id="contact-first-name"
          name="firstName"
          type="text"
          autoComplete="given-name"
          value={formData.firstName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={errors.firstName ? 'contact-first-name-error' : undefined}
        />
        {errors.firstName && (
          <p className="form-error" id="contact-first-name-error" role="alert">
            {errors.firstName}
          </p>
        )}

        <label htmlFor="contact-last-name">Nazwisko:</label>
        <input
          id="contact-last-name"
          name="lastName"
          type="text"
          autoComplete="family-name"
          value={formData.lastName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.lastName)}
          aria-describedby={errors.lastName ? 'contact-last-name-error' : undefined}
        />
        {errors.lastName && (
          <p className="form-error" id="contact-last-name-error" role="alert">
            {errors.lastName}
          </p>
        )}

        <label htmlFor="contact-email">Email:</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errors.email && (
          <p className="form-error" id="contact-email-error" role="alert">
            {errors.email}
          </p>
        )}

        <label htmlFor="contact-question">Treść pytania:</label>
        <textarea
          id="contact-question"
          name="question"
          rows="5"
          value={formData.question}
          onChange={handleChange}
        />

        <button className="contact-submit" type="submit">
          Wyślij
        </button>
        {submitted && (
          <p className="form-success" role="status">
            Formularz został poprawnie wypełniony.
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactSection;