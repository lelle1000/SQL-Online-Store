export function revealAdminPane(revealPaneElement, hidePaneElement) {
    revealPaneElement.classList.add("REVEAL")
    revealPaneElement.classList.remove("HIDE")

    hidePaneElement.classList.add("HIDE")
    hidePaneElement.classList.remove("REVEAL")
}