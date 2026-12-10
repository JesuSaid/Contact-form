const form = document.querySelector('.contact')
const errorName = document.getElementById('errorName')
const inputName = document.getElementById('name')
const errorEmail = document.getElementById('errorEmail')
const inputEmail = document.getElementById('email')

let sendForm = false

form.addEventListener('submit', (event) => {
    event.preventDefault()
    sendForm = true
    const statusName = validateName()
    const statusEmail = validateEmail()
    if (statusName && statusEmail) {
        console.log("dentro del if")
    }
})

form.addEventListener('input', () => {
    if (sendForm) {
        console.log("validando")
        validateName()
        validateEmail()
        
    }
})

function validateName() {
    if (inputName.validity.valueMissing === true) {
        nameEmpty()
        return false
    } else {
        nameCorrect()
        return true
    }
}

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

function nameEmpty() {
    errorName.removeAttribute('hidden')
    inputName.setAttribute('aria-invalid', 'true')
    errorEmail.textContent = 'This field is required'
}

function nameCorrect() {
    errorName.setAttribute('hidden', '')
    inputName.setAttribute('aria-invalid', 'false')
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