/*=========================================
            LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader-wrapper");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1200);

});


/*=========================================
            CURRENT DATE
=========================================*/

const dateInput = document.querySelector(".date-box input");

if (dateInput) {

    const today = new Date().toISOString().split("T")[0];

    dateInput.value = today;

}


/*=========================================
            DARK MODE
=========================================*/

const themeBtn = document.querySelector(".theme-toggler");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const icon = themeBtn.querySelector("i");

        if (document.body.classList.contains("dark-theme")) {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        } else {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    });

}


/*=========================================
            MOBILE SIDEBAR
=========================================*/

const menuBtn = document.querySelector(".menu-btn");

const sidebar = document.querySelector(".sidebar");

if (menuBtn && sidebar) {

    menuBtn.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}


/*=========================================
      CLOSE SIDEBAR ON OUTSIDE CLICK
=========================================*/

document.addEventListener("click", (e) => {

    if (

        sidebar &&
        window.innerWidth <= 992 &&
        !sidebar.contains(e.target) &&
        !menuBtn.contains(e.target)

    ) {

        sidebar.classList.remove("active");

    }

});
/*=========================================
            LIVE SEARCH
=========================================*/

const searchInput = document.querySelector(".search-box input");

const tableRows = document.querySelectorAll("tbody tr");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        tableRows.forEach(row => {

            const text = row.textContent.toLowerCase();

            if (text.includes(value)) {

                row.style.display = "";

            } else {

                row.style.display = "none";

            }

        });

    });

}


/*=========================================
        NOTIFICATION ANIMATION
=========================================*/

const notification = document.querySelector(".notification");

if (notification) {

    notification.addEventListener("click", () => {

        notification.style.transform = "scale(1.15)";

        setTimeout(() => {

            notification.style.transform = "scale(1)";

        }, 200);

    });

}


/*=========================================
        QUICK ACTION BUTTONS
=========================================*/

const actionButtons = document.querySelectorAll(".action-btn");

actionButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(button.innerText + " Clicked!");

    });

});


/*=========================================
        ANIMATED COUNTERS
=========================================*/

const cards = document.querySelectorAll(".card h2");

cards.forEach(card => {

    const text = card.innerText;

    const number = parseInt(text.replace(/[^0-9]/g, ""));

    if (isNaN(number)) return;

    let count = 0;

    const speed = Math.ceil(number / 80);

    const updateCounter = () => {

        count += speed;

        if (count < number) {

            if (text.includes("PKR")) {

                card.innerText = "PKR " + count.toLocaleString();

            } else {

                card.innerText = count.toLocaleString();

            }

            requestAnimationFrame(updateCounter);

        } else {

            card.innerText = text;

        }

    };

    updateCounter();

});


/*=========================================
        CARD HOVER EFFECT
=========================================*/

const cardsHover = document.querySelectorAll(".card");

cardsHover.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});
/*=========================================
            CHART.JS
=========================================*/

const chartCanvas = document.getElementById("salesChart");

if (chartCanvas) {

    new Chart(chartCanvas, {

        type: "line",

        data: {

            labels: [

                "Jan",

                "Feb",

                "Mar",

                "Apr",

                "May",

                "Jun",

                "Jul"

            ],

            datasets: [

                {

                    label: "Sales",

                    data: [

                        12000,

                        19000,

                        15000,

                        24000,

                        21000,

                        28000,

                        35000

                    ],

                    borderColor: "#6C63FF",

                    backgroundColor: "rgba(108,99,255,.15)",

                    borderWidth: 3,

                    fill: true,

                    tension: .4,

                    pointRadius: 5,

                    pointBackgroundColor: "#6C63FF"

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: true

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}


/*=========================================
        SAVE DARK MODE
=========================================*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

    const icon = document.querySelector(".theme-toggler i");

    if (icon) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

}


const toggleButton = document.querySelector(".theme-toggler");

if (toggleButton) {

    toggleButton.addEventListener("click", () => {

        if (document.body.classList.contains("dark-theme")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    });

}


/*=========================================
        KEYBOARD SHORTCUT
=========================================*/

document.addEventListener("keydown", (event) => {

    if (event.ctrlKey && event.key.toLowerCase() === "d") {

        event.preventDefault();

        document.body.classList.toggle("dark-theme");

    }

});


/*=========================================
        WELCOME MESSAGE
=========================================*/

setTimeout(() => {

    console.log("Welcome to Fizza's Dashboard 🚀");

}, 1500);


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(.95)";

        setTimeout(() => {

            this.style.transform = "scale(1)";

        }, 120);

    });

});


/*=========================================
        FADE IN ANIMATION
=========================================*/

const sections = document.querySelectorAll(

    ".card, .recent-orders, .recent-updates, .sales-analytics, .sales-chart, .quick-actions"

);

sections.forEach((section, index) => {

    section.style.opacity = "0";

    section.style.transform = "translateY(20px)";

    section.style.transition = "all .6s ease";

    setTimeout(() => {

        section.style.opacity = "1";

        section.style.transform = "translateY(0)";

    }, index * 150);

});


/*=========================================
        FOOTER YEAR
=========================================*/

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = `© ${year} Fizza's Dashboard | Designed & Developed by <strong>Fizza Yousaf</strong>`;

}


/*=========================================
        PAGE TITLE ANIMATION
=========================================*/

document.title = "📊 Fizza's Dashboard";


/*=========================================
            END OF JAVASCRIPT
=========================================*/