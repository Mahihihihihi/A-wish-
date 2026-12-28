/* ================================
   WEBSITE INTERACTIONS
   ================================ */

const openButton = document.getElementById("open-card");
const toAvengersButton = document.getElementById("to-avengers");
const pageThree = document.getElementById("page-three");
const pageFour = document.getElementById("page-four");
const toMemesButton = document.getElementById("to-memes");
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

if (toAvengersButton && pageThree) {

    toAvengersButton.addEventListener("click", () => {

        pageThree.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


/* =================================
   PAGE 3 → PAGE 4
   ================================= */

if (toMemesButton && pageFour) {

    toMemesButton.addEventListener("click", () => {

        pageFour.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}
