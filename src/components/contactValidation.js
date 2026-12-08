function validateContactForm(formData) {
  const errors = {};

  if (formData.firstName.trim().length < 3) {
    errors.firstName = 'Imię musi mieć co najmniej 3 znaki.';
  }
  if (formData.lastName.trim().length < 2) {
    errors.lastName = 'Nazwisko musi mieć co najmniej 2 znaki.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    errors.email = 'Podaj poprawny adres e-mail.';
  }

  return errors;
}

export default validateContactForm;
