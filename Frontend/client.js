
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