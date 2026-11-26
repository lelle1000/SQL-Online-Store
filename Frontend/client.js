const logInPopUpClose = document.getElementById("closeLogInPopUp");
const logInPopUp = document.getElementById("logInPopup")
const logInNavButton = document.getElementById("logInNavButton")
const logInPopUpClickHere = document.getElementById("loginPopupClickHere")

const registerPopUpClose = document.getElementById("closeRegisterPopUp")
const registerPopUp = document.getElementById("registerPopup")
const registerNavButton = document.getElementById("registerNavButton")
const registerPopUpClickHere = document.getElementById("registerPopupClickHere")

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

logInPopUpClose.addEventListener("click", () => {
    logInPopUp.classList.add("HIDE")
    logInPopUp.classList.remove("REVEAL")
});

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

registerPopUpClose.addEventListener("click", () => {
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
});

registerPopUpClickHere.addEventListener("click", () => {
    registerPopUp.classList.add("HIDE")
    registerPopUp.classList.remove("REVEAL")
    logInPopUp.classList.add("REVEAL")
    logInPopUp.classList.remove("HIDE")
})