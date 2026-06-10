// ==========================
// MODAL
// ==========================

function openModal(){

    document.getElementById(
        "activityModal"
    ).style.display = "flex";

}

function closeModal(){

    document.getElementById(
        "activityModal"
    ).style.display = "none";

}

// ==========================
// LOCAL STORAGE
// ==========================

let activities =

    JSON.parse(
        localStorage.getItem(
            "ecoActivities"
        )
    ) || [];

// ==========================
// CHART VARIABLES
// ==========================

let pieChart;
let lineChart;

// ==========================
// INITIALIZE CHARTS
// ==========================

function initializeCharts(){

    // PIE CHART

    pieChart = new Chart(

        document.getElementById(
            "pieChart"
        ),

        {

            type:"pie",

            data:{

                labels:[
                    "Travel",
                    "Food",
                    "Electricity"
                ],

                datasets:[{

                    data:[0,0,0],

                    backgroundColor:[
                        "#3b82f6",
                        "#22c55e",
                        "#f59e0b"
                    ]

                }]
            }
        }
    );

    // LINE CHART

    lineChart = new Chart(

        document.getElementById(
            "lineChart"
        ),

        {

            type:"line",

            data:{

                labels:[
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat",
                    "Sun"
                ],

                datasets:[

                    {
                        label:"Travel",
                        data:[0,0,0,0,0,0,0],
                        borderColor:"#3b82f6",
                        tension:0.4
                    },

                    {
                        label:"Food",
                        data:[0,0,0,0,0,0,0],
                        borderColor:"#22c55e",
                        tension:0.4
                    },

                    {
                        label:"Electricity",
                        data:[0,0,0,0,0,0,0],
                        borderColor:"#f59e0b",
                        tension:0.4
                    }

                ]
            }
        }
    );
}

// ==========================
// EMISSION CALCULATOR
// ==========================

function calculateEmission(
    category,
    amount
){

    let emission = 0;

    // TRAVEL

    if(category === "Travel"){

        emission = amount * 0.12;
    }

    // FOOD

    else if(category === "Food"){

        emission = amount * 2.5;
    }

    // ELECTRICITY

    else if(category === "Electricity"){

        emission = amount * 0.4;
    }

    return emission;
}

// ==========================
// UPDATE DASHBOARD
// ==========================

function updateDashboard(){

    const activityList =

        document.getElementById(
            "activityList"
        );

    activityList.innerHTML = "";

    let total = 0;

    let travel = 0;
    let food = 0;
    let electricity = 0;

    // ==========================
    // LOOP ACTIVITIES
    // ==========================

    activities.forEach(activity => {

        total += activity.emission;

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

        // ICONS

        let icon = "fa-bus";
        let badge = "blue-badge";
        let unit = "km";

        if(activity.category === "Food"){

            icon = "fa-utensils";
            badge = "green-badge";
            unit = "meals";
        }

        if(activity.category === "Electricity"){

            icon = "fa-bolt";
            badge = "yellow-badge";
            unit = "kWh";
        }

        // CREATE ACTIVITY

        activityList.innerHTML += `

            <div class="activity">

                <div class="left">

                    <div class="activity-icon">

                        <i class="fa-solid ${icon}"></i>

                    </div>

                    <div>

                        <h3>
                            ${activity.name}
                        </h3>

                        <p>
                            ${activity.amount} ${unit}
                        </p>

                    </div>

                </div>

                <div class="badge ${badge}">

                    ${activity.emission.toFixed(2)} kg

                </div>

            </div>

        `;
    });

    // ==========================
    // UPDATE SUMMARY CARDS
    // ==========================

    document.getElementById(
        "todayEmission"
    ).innerHTML =

        total.toFixed(1)
        + " <span>kg CO₂</span>";

    document.getElementById(
        "weekEmission"
    ).innerHTML =

        total.toFixed(1)
        + " <span>kg CO₂</span>";

    document.getElementById(
        "monthEmission"
    ).innerHTML =

        total.toFixed(1)
        + " <span>kg CO₂</span>";

    document.getElementById(
        "totalEmission"
    ).innerHTML =

        total.toFixed(1)
        + " <span>kg CO₂</span>";

    // ==========================
    // LIVE PIE CHART UPDATE
    // ==========================

    pieChart.data.datasets[0].data = [

        travel,
        food,
        electricity

    ];

    pieChart.update();

    // ==========================
    // LIVE LINE CHART UPDATE
    // ==========================

    lineChart.data.datasets[0].data = [

        travel * 0.2,
        travel * 0.3,
        travel * 0.4,
        travel * 0.5,
        travel * 0.6,
        travel * 0.8,
        travel

    ];

    lineChart.data.datasets[1].data = [

        food * 0.2,
        food * 0.3,
        food * 0.4,
        food * 0.5,
        food * 0.6,
        food * 0.8,
        food

    ];

    lineChart.data.datasets[2].data = [

        electricity * 0.2,
        electricity * 0.3,
        electricity * 0.4,
        electricity * 0.5,
        electricity * 0.6,
        electricity * 0.8,
        electricity

    ];

    lineChart.update();

    // ==========================
    // SAVE LOCAL STORAGE
    // ==========================

    localStorage.setItem(

        "ecoActivities",

        JSON.stringify(activities)

    );
}

// ==========================
// ADD ACTIVITY
// ==========================

const form =

    document.getElementById(
        "activityForm"
    );

form.addEventListener(

    "submit",

    function(e){

        e.preventDefault();

        const category =

            document.getElementById(
                "category"
            ).value;

        const activityName =

            document.getElementById(
                "activityName"
            ).value;

        const amount =

            parseFloat(

                document.getElementById(
                    "amount"
                ).value

            );

        // DYNAMIC EMISSION

        const emission =

            calculateEmission(
                category,
                amount
            );

        // STORE

        activities.push({

            category:category,

            name:activityName,

            amount:amount,

            emission:emission

        });

        // LIVE UPDATE

        updateDashboard();

        // RESET

        form.reset();

        closeModal();

    }

);

// ==========================
// CLEAR DATA
// ==========================

function clearData(){

    activities = [];

    localStorage.removeItem(
        "ecoActivities"
    );

    updateDashboard();
}

// ==========================
// INITIALIZE
// ==========================

initializeCharts();

updateDashboard();
// ==========================
// DARK MODE
// ==========================

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

    localStorage.setItem(

        "darkMode",

        document.body.classList.contains(
            "dark-mode"
        )

    );
}

// LOAD DARK MODE

if(

    localStorage.getItem(
        "darkMode"
    ) === "true"

){

    document.body.classList.add(
        "dark-mode"
    );
}
// ==========================
// DOWNLOAD PDF
// ==========================

function downloadPDF(){

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
        "EcoTrack Sustainability Report",
        20,
        20
    );

    doc.setFontSize(14);

    doc.text(
        "Total Activities: "
        + activities.length,
        20,
        50
    );

    let y = 80;

    activities.forEach(activity => {

        doc.text(

            `${activity.category}
            - ${activity.name}
            - ${activity.emission.toFixed(2)}kg`,

            20,

            y

        );

        y += 12;

    });

    doc.save(
        "EcoTrack_Report.pdf"
    );
}