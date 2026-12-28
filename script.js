/* ================================
   PAGE 1 — INTERACTIONS
   ================================ */

const openButton = document.getElementById("open-card");

openButton.addEventListener("click", () => {

    /*
        We'll connect this button to Page 2
        once Page 2 is built.

        For now, give the button a little
        visual confirmation.
    */

    openButton.classList.add("clicked");

    setTimeout(() => {
        openButton.classList.remove("clicked");
    }, 300);

});
