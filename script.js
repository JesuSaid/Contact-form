const form = document.querySelector('.contact')
const errorName = document.getElementById('errorName')
const inputName = document.getElementById('name')
const errorLast = document.getElementById('errorLast')
const inputLast = document.getElementById('last')
const errorEmail = document.getElementById('errorEmail')
const inputEmail = document.getElementById('email')
const errorMessage = document.getElementById('errorMessage')
const inputMessage = document.getElementById('message')
const errorConsent = document.getElementById('errorConsent')
const inputConsent = document.getElementById('consent')
const errorQuery = document.getElementById('errorQuery')
const inputEnquiry = document.getElementById('enquiry')
const inputRequest = document.getElementById('request')
const success = document.getElementById('success')

let sendForm = false

form.addEventListener('submit', (event) => {
    event.preventDefault()
    success.setAttribute('hidden','')
    sendForm = true
    const statusName = validateName()
    const statusLast = validateLast()
    const statusEmail = validateEmail()
    const statusQuery = validateQuery()
    const statusMessage = validateMessage()
    const statusConsent = validateConsent()
    
    if (statusName && statusLast && statusEmail && statusQuery && statusMessage && statusConsent) {
        success.removeAttribute('hidden')
    }
})

form.addEventListener('input', () => {
    if (sendForm) {
        console.log("validando")
        validateName()
        validateLast()
        validateEmail()
        validateMessage()
        validateConsent()
        validateQuery()
    }
})

function validateName() {
    const nameClean = inputName.value.trim()
    if (nameClean === "") {
        nameEmpty()
        return false
    } else {
        nameCorrect()
        return true
    }
}

function validateLast() {
    const lastClean = inputLast.value.trim()
    if (lastClean === "") {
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
    const messageClean = inputMessage.value.trim()
    if (messageClean === "") {
        messageEmpty()
        return false
    } else {
        messageCorrect()
        return true
    }
}

function validateConsent() {
    if (inputConsent.validity.valueMissing === true) {
        consentEmpty()
        return false
    } else {
        consentCorrect()
        return true
    }
}

function validateQuery() {
    if (inputEnquiry.validity.valueMissing === true || inputRequest.validity.valueMissing === true) {
        queryEmpty()
        return false
    } else {
        queryCorrect()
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
    inputEmail.setAttribute("aria-invalid", "true")
    if (errorEmail.textContent !== 'This field is required') {
        errorEmail.textContent = 'This field is required'
    }
}

function emailInvalid() {
    inputEmail.setAttribute('aria-invalid', 'true')
    if (errorEmail.textContent !== 'Valid email required') {
        errorEmail.textContent = 'Valid email required'
    }
}

function emailCorrect() {
    errorEmail.textContent = ''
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

function consentEmpty() {
    errorConsent.removeAttribute('hidden')
    inputConsent.setAttribute('aria-invalid', 'true')
}

function consentCorrect() {
    errorConsent.setAttribute('hidden', '')
    inputConsent.setAttribute('aria-invalid', 'false')
}

function queryEmpty() {
    errorQuery.removeAttribute('hidden')
    inputEnquiry.setAttribute('aria-invalid', 'true')
    inputRequest.setAttribute('aria-invalid', 'true')
}

function queryCorrect() {
    errorQuery.setAttribute('hidden', '')
    inputEnquiry.setAttribute('aria-invalid', 'false')
    inputRequest.setAttribute('aria-invalid', 'false')
}