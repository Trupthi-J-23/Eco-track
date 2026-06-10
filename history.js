// ==========================
// LOAD DATA
// ==========================

let activities =
    JSON.parse(
        localStorage.getItem("ecoActivities")
    ) || [];

// ==========================
// TOTALS
// ==========================

let travel = 0;
let food = 0;
let electricity = 0;

// ==========================
// TABLE
// ==========================

const tableBody =
    document.getElementById(
        "historyTableBody"
    );

// ==========================
// LOOP ACTIVITIES
// ==========================

activities.forEach(activity => {

    // CATEGORY TOTALS

    if(activity.category === "Travel"){

        travel += activity.emission;
    }

    else if(activity.category === "Food"){

        food += activity.emission;
    }

    else{

        electricity += activity.emission;
    }

    // UNITS

    let unit = "km";

    if(activity.category === "Food"){

        unit = "meals";
    }

    if(activity.category === "Electricity"){

        unit = "kWh";
    }

    // TABLE ROW

    tableBody.innerHTML += `

        <tr>

            <td>${activity.category}</td>

            <td>${activity.name}</td>

            <td>
                ${activity.amount} ${unit}
            </td>

            <td>
                ${activity.emission.toFixed(2)} kg
            </td>

        </tr>

    `;
});

// ==========================
// UPDATE CARDS
// ==========================

document.getElementById(
    "travelTotal"
).innerText =

    travel.toFixed(1) + " kg";

document.getElementById(
    "foodTotal"
).innerText =

    food.toFixed(1) + " kg";

document.getElementById(
    "electricityTotal"
).innerText =

    electricity.toFixed(1) + " kg";

// ==========================
// BAR CHART
// ==========================

new Chart(

    document.getElementById(
        "barChart"
    ),

    {

        type:"bar",

        data:{

            labels:[
                "Travel",
                "Food",
                "Electricity"
            ],

            datasets:[{

                label:"CO₂ Emissions",

                data:[
                    travel,
                    food,
                    electricity
                ],

                backgroundColor:[
                    "#3b82f6",
                    "#22c55e",
                    "#f59e0b"
                ]

            }]
        }
    }
);

// ==========================
// DOUGHNUT CHART
// ==========================

new Chart(

    document.getElementById(
        "doughnutChart"
    ),

    {

        type:"doughnut",

        data:{

            labels:[
                "Travel",
                "Food",
                "Electricity"
            ],

            datasets:[{

                data:[
                    travel,
                    food,
                    electricity
                ],

                backgroundColor:[
                    "#3b82f6",
                    "#22c55e",
                    "#f59e0b"
                ]

            }]
        }
    }
);

// ==========================
// CLEAR HISTORY
// ==========================

function clearHistory(){

    localStorage.removeItem(
        "ecoActivities"
    );

    location.reload();
}