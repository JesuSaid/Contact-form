const form = document.querySelector('.contact')
const errorEmail = document.getElementById('errorEmail')
const inputEmail = document.getElementById('email')

let sendForm = false

form.addEventListener('submit', (event) => {
    event.preventDefault()
    sendForm = true
    const statusEmail = validateEmail()
    if (statusEmail) {
        console.log("destro del if")
    }
})

form.addEventListener('input', () => {
    if (sendForm) {
        console.log("validando")
        validateEmail()
    }
})

function validateEmail() {
    if (inputEmail.validity.valueMissing === true) {
        emailEmpty()
        return false
    } else if (inputEmail.validity.typeMismatch) {
        emailInvalid()
        return false
    } else {
        emailCorrect()
        return true
    }
}

function emailEmpty() {
    errorEmail.removeAttribute('hidden')
    inputEmail.setAttribute("aria-invalid", "true")
    errorEmail.textContent = 'This field is required'
}

function emailInvalid() {
    errorEmail.removeAttribute('hidden')
    inputEmail.setAttribute('aria-invalid', 'true')
    errorEmail.textContent = 'Valid email required'
}

function emailCorrect() {
    errorEmail.setAttribute('hidden', '')
    inputEmail.setAttribute('aria-invalid', 'false')
}