
const logInPopUp = document.getElementById("logInPopup")
const logInNavButton = document.getElementById("logInNavButton")
const logInPopUpClickHere = document.getElementById("loginPopupClickHere")

const registerPopUp = document.getElementById("registerPopup")
const registerNavButton = document.getElementById("registerNavButton")
const registerPopUpClickHere = document.getElementById("registerPopupClickHere")

const closePopUpButton = document.querySelectorAll(".closePopUp")
const popUpBackStep = document.querySelectorAll(".popUpBackStep")

const adminPopUp = document.getElementById("adminPopUp")
const adminNavButton = document.getElementById("adminController")

const adminTerminalPane = document.getElementById("adminTerminalPane")

const addSupplierPane = document.getElementById("addSupplierPane")
const addSupplierButton = document.getElementById("addSupplierButton")

const logIn = document.getElementById("logIn")
const emailLogInInputField = document.getElementById("emailInputLogIn")
const passwordLogInInputField = document.getElementById("passwordInputLogIn")

const popupTitleLogin = document.getElementById("popupTitleLogin")

const register = document.getElementById("register")
const firstNameRegisterInputField = document.getElementById("firstNameInputRegister")
const lastNameRegisterInputField = document.getElementById("lastNameInputRegister")
const emailRegisterInputField = document.getElementById("emailInputRegister")
const addressInputRegister = document.getElementById("addressInputRegister")
const cityInputRegister = document.getElementById("cityInputRegister")
const countryInputRegister = document.getElementById("countryInputRegister")
const phoneNumberInputRegister = document.getElementById("phoneNumberInputRegister")
const passwordRegisterInputField = document.getElementById("passwordInputRegisterCheck")
const confirmPasswordRegisterInputField = document.getElementById("confirmPasswordInputRegisterCheck")

const popupTitleRegister = document.getElementById("popupTitleRegister")



closePopUpButton.forEach(button => {
    button.addEventListener("click", (event) => {
    const target = event.currentTarget.closest(".POPUP")

    target.classList.add("HIDE")
    target.classList.remove("REVEAL")
});
});

popUpBackStep.forEach(button => {
    button.addEventListener("click", (event) => {
    const target = event.currentTarget.closest(".popUpPane")

    target.classList.add("HIDE")
    target.classList.remove("REVEAL")

    adminTerminalPane.classList.add("REVEAL")
    adminTerminalPane.classList.remove("HIDE")
});
});

logInNavButton.addEventListener("click", () => {
    if(logInPopUp.classList.contains("REVEAL")) {
        logInPopUp.classList.add("HIDE")
        logInPopUp.classList.remove("REVEAL")
        return;
    }

    logInPopUp.classList.add("REVEAL")
    logInPopUp.classList.remove("HIDE")
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
})

logInPopUpClickHere.addEventListener("click", () => {
    registerPopUp.classList.add("REVEAL")
    registerPopUp.classList.remove("HIDE")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

registerNavButton.addEventListener("click", () => {
    if(registerPopUp.classList.contains("REVEAL")) {
        registerPopUp.classList.add("HIDE")
        registerPopUp.classList.remove("REVEAL")
        return;
    }

    registerPopUp.classList.add("REVEAL")
    registerPopUp.classList.remove("HIDE")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

registerPopUpClickHere.addEventListener("click", () => {
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
    logInPopUp.classList.add("REVEAL")
    logInPopUp.classList.remove("HIDE")
})

adminNavButton.addEventListener("click", () => {
    if(adminPopUp.classList.contains("REVEAL")) {
        adminPopUp.classList.add("HIDE")
        adminPopUp.classList.remove("REVEAL")
        registerPopUp.classList.add("HIDE")
        registerPopUp.classList.remove("REVEAL")
        logInPopUp.classList.add("HIDE")
        logInPopUp.classList.remove("REVEAL")
        return;
    }
    adminPopUp.classList.remove("HIDE")
    adminPopUp.classList.add("REVEAL")

    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
})

addSupplierButton.addEventListener("click", () => {
    addSupplierPane.classList.add("REVEAL")
    addSupplierPane.classList.remove("HIDE")

    adminTerminalPane.classList.add("HIDE")
    adminTerminalPane.classList.remove("REVEAL")
})


logIn.addEventListener("click", async () => {
    const originalColor = popupTitleLogin.style.color
    const originalText = popupTitleLogin.textContent
    const response = await fetch("http://localhost:8000/homepage/login", {
        method: "POST",
        body: JSON.stringify({e_mail: emailLogInInputField.value, passKey: passwordLogInInputField.value}),
        headers: { "Content-Type": "application/json" }
    });
    const resourceBody = await response.json();
    if (response.status !== 200) {
        popupTitleLogin.textColor = "red"
        popupTitleLogin.textContent = "Wrong email or password"
        setTimeout(() => {
            popupTitleLogin.style.color = originalColor
            popupTitleLogin.textContent = originalText
        }, 4000);
        return;
    }

})

register.addEventListener("click", async () => {
    const originalColor = popupTitleRegister.style.color
    const originalText = popupTitleRegister.textContent
    const response = await fetch("http://localhost:8000/homepage/register", {
        method: "POST",
        body: JSON.stringify({first_name: firstNameRegisterInputField.value, last_name: lastNameRegisterInputField.value, e_mail: emailRegisterInputField.value, address: addressInputRegister.value, city: cityInputRegister.value, country: countryInputRegister.value, phoneNumber: phoneNumberInputRegister.value, passKey: passwordRegisterInputField.value, passKeyConfirm: confirmPasswordRegisterInputField.value}),
        headers: { "Content-Type": "application/json" }
    });
    const resourceBody = await response.json();
    if (response.status !== 200) {
        popupTitleRegister.textColor = "red"
        popupTitleRegister.textContent = "Account already exist with that phone number or email"
        setTimeout(() => {
            popupTitleRegister.style.color = originalColor
            popupTitleRegister.textContent = originalText
        }, 4000);
        return;
    }

})