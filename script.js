/* ================================
   WEBSITE INTERACTIONS
   ================================ */

const openButton = document.getElementById("open-card");
const toAvengersButton = document.getElementById("to-avengers");
const pageTwo = document.getElementById("page-two");


/* =================================
   PAGE 1 → PAGE 2
   ================================= */

openButton.addEventListener("click", () => {

    pageTwo.scrollIntoView({
        behavior: "smooth"
    });

});


/* =================================
   PAGE 2 → PAGE 3
   ================================= */

toAvengersButton.addEventListener("click", () => {

    /*
        Page 3 isn't built yet.

        We'll connect this button once
        the Avengers section exists.
    */

    console.log("Avengers section coming soon.");

});
