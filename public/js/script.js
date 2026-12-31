
(() => {
  'use strict'

  const forms = document.querySelectorAll('form.needs-validation')

  const updateControlValidity = control => {
    if (!control.willValidate) {
      return
    }

    const isValid = control.validity.valid
    const isEmptyOptional = !control.required && control.value === ''

    control.classList.toggle('is-invalid', !isValid)
    control.classList.toggle('is-valid', isValid && !isEmptyOptional)
    control.setAttribute('aria-invalid', String(!isValid))
  }

  for (const form of forms) {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')

      for (const control of form.elements) {
        updateControlValidity(control)
      }
    })

    form.addEventListener('input', event => {
      const control = event.target
      if (form.classList.contains('was-validated')) {
        updateControlValidity(control)
      }
    })
  }
})()