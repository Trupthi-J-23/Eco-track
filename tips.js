// ==========================
// FILTER CHALLENGES
// ==========================

function filterChallenges(category, button){

    const cards =
        document.querySelectorAll(
            ".challenge-card"
        );

    // REMOVE ACTIVE

    document
        .querySelectorAll(".filter-btn")
        .forEach(btn => {

            btn.classList.remove(
                "active-filter"
            );

        });

    // ADD ACTIVE

    button.classList.add(
        "active-filter"
    );

    // FILTER

    cards.forEach(card => {

        if(

            category === "All"

            ||

            card.dataset.category === category

        ){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

}

// ==========================
// COMPLETE BUTTONS
// ==========================

const completeButtons =
    document.querySelectorAll(
        ".complete-btn"
    );

completeButtons.forEach(button => {

    button.addEventListener("click", function(){

        const card =
            this.parentElement;

        // TOGGLE COMPLETE

        card.classList.toggle(
            "completed"
        );

        // BUTTON TEXT

        if(

            card.classList.contains(
                "completed"
            )

        ){

            this.innerText =
                "Mark Incomplete";

            this.classList.add(
                "completed-btn"
            );

        }

        else{

            this.innerText =
                "Mark Complete";

            this.classList.remove(
                "completed-btn"
            );
        }

        updateCount();

    });

});

// ==========================
// UPDATE COUNT
// ==========================

function updateCount(){

    const completed =
        document.querySelectorAll(
            ".completed"
        ).length;

    const total =
        document.querySelectorAll(
            ".challenge-card"
        ).length;

    document.getElementById(
        "challengeCount"
    ).innerText =

        `${completed} of ${total} challenges completed`;

}

updateCount();