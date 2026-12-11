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
const visually = document.getElementById('success-status')

let sendForm = false
let successAnnouncementTimer

form.addEventListener('submit', (event) => {
    clearTimeout(successAnnouncementTimer)
    event.preventDefault()
    success.setAttribute('hidden','')
    visually.textContent = ""
    sendForm = true
    const statusName = validateName()
    const statusLast = validateLast()
    const statusEmail = validateEmail()
    const statusQuery = validateQuery()
    const statusMessage = validateMessage()
    const statusConsent = validateConsent()
    
    if (statusName && statusLast && statusEmail && statusQuery && statusMessage && statusConsent) {
        success.removeAttribute('hidden')
        successAnnouncementTimer = setTimeout(() => {
            visually.textContent = "Message Sent! Thanks for completing the form. We'll be in touch soon!"
        }, 0)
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
    if (errorName.textContent !== 'This field is required') {
        errorName.textContent = 'This field is required'
    }
    inputName.setAttribute('aria-invalid', 'true')
}

function nameCorrect() {
    errorName.textContent = ''
    inputName.setAttribute('aria-invalid', 'false')
}

function lastEmpty() {
    if (errorLast.textContent !== 'This field is required') {
        errorLast.textContent = 'This field is required'
    }
    inputLast.setAttribute('aria-invalid', 'true')
}

function lastCorrect() {
    errorLast.textContent = ''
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
    if (errorMessage.textContent !== 'This field is required') {
        errorMessage.textContent = 'This field is required'
    }
    inputMessage.setAttribute('aria-invalid', 'true')
}

function messageCorrect() {
    errorMessage.textContent = ''
    inputMessage.setAttribute('aria-invalid', 'false')
}

function consentEmpty() {
    if (errorConsent.textContent !== 'To submit this form, please consent to being contacted') {
        errorConsent.textContent = 'To submit this form, please consent to being contacted'
    }
    inputConsent.setAttribute('aria-invalid', 'true')
}

function consentCorrect() {
    errorConsent.textContent = ''
    inputConsent.setAttribute('aria-invalid', 'false')
}

function queryEmpty() {
    if (errorQuery.textContent !== 'Please select a query type') {
        errorQuery.textContent = 'Please select a query type'
    }
    inputEnquiry.setAttribute('aria-invalid', 'true')
    inputRequest.setAttribute('aria-invalid', 'true')
}

function queryCorrect() {
    errorQuery.textContent = ''
    inputEnquiry.setAttribute('aria-invalid', 'false')
    inputRequest.setAttribute('aria-invalid', 'false')
}