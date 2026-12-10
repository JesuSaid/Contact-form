const form = document.querySelector('.contact')
const errorName = document.getElementById('errorName')
const inputName = document.getElementById('name')
const errorLast = document.getElementById('errorLast')
const inputLast = document.getElementById('last')
const errorEmail = document.getElementById('errorEmail')
const inputEmail = document.getElementById('email')
const errorMessage = document.getElementById('errorMessage')
const inputMessage = document.getElementById('message')

let sendForm = false

form.addEventListener('submit', (event) => {
    event.preventDefault()
    sendForm = true
    const statusName = validateName()
    const statusLast = validateLast()
    const statusEmail = validateEmail()
    const statusMessage = validateMessage()
    if (statusName && statusLast && statusEmail && statusMessage) {
        console.log("dentro del if")
    }
})

form.addEventListener('input', () => {
    if (sendForm) {
        console.log("validando")
        validateName()
        validateLast()
        validateEmail()
        validateMessage()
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

function validateLast() {
    if (inputLast.validity.valueMissing === true) {
        lastEmpty()
        return false
    } else {
        lastCorrect()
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

function validateMessage() {
    if (inputMessage.validity.valueMissing === true) {
        messageEmpty()
        return false
    } else {
        messageCorrect()
        return true
    }
}

function nameEmpty() {
    errorName.removeAttribute('hidden')
    inputName.setAttribute('aria-invalid', 'true')
}

function nameCorrect() {
    errorName.setAttribute('hidden', '')
    inputName.setAttribute('aria-invalid', 'false')
}

function lastEmpty() {
    errorLast.removeAttribute('hidden')
    inputLast.setAttribute('aria-invalid', 'true')
}

function lastCorrect() {
    errorLast.setAttribute('hidden', '')
    inputLast.setAttribute('aria-invalid', 'false')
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

function messageEmpty() {
    errorMessage.removeAttribute('hidden')
    inputMessage.setAttribute('aria-invalid', 'true')
}

function messageCorrect() {
    errorMessage.setAttribute('hidden', '')
    inputMessage.setAttribute('aria-invalid', 'false')
}