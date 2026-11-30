
// SELECT ELEMENTS TO ANIMATE
const revealElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .about-heading, .about-content, .expertise-heading, .expertise-card, .projects-heading, .project-card, .founder-content, .founder-visual, .contact-content, .contact-note"
);

// ADD REVEAL CLASS
revealElements.forEach((element) => {
    element.classList.add("reveal");
});

// WATCH ELEMENTS AS THEY ENTER THE SCREEN
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// START OBSERVING
revealElements.forEach((element) => {
    observer.observe(element);
});


// BBK LABS MONTHLY WISHES SYSTEM

const monthTitle = document.getElementById("month-title");
const monthMessage = document.getElementById("month-message");
const shareButton = document.getElementById("share-wishes");

const monthlyMessages = {
    January: "A new year, a fresh beginning. Dream bigger, work smarter and build something extraordinary.",
    February: "Keep growing, keep believing and keep moving towards the life you envision.",
    March: "New opportunities are waiting. Stay focused, stay consistent and keep building.",
    April: "Let this month remind you that progress comes from patience and consistent effort.",
    May: "Your dreams deserve action. Take bold steps and make this month count.",
    June: "Halfway through the year. Reflect, refocus and keep pushing towards your goals.",
    July: "A new month means another opportunity to become better than yesterday.",
    August: "Stay committed to your vision. Small steps today create remarkable results tomorrow.",
    September: "Keep showing up. Your consistency today is building your success tomorrow.",
    October: "Think bigger, work harder and never stop creating opportunities for yourself.",
    November: "Finish strong. Every ending is an opportunity to prepare for a greater beginning.",
    December: "Celebrate your progress, appreciate your journey and prepare for greater possibilities."
};

 function updateMonthlyWishes() {
    const currentDate = new Date();

    const month = currentDate.toLocaleString("en-US", {
        month: "long"
    });

    const year = currentDate.getFullYear();
    const day = currentDate.getDate();

    const lastDay = new Date(
        year,
        currentDate.getMonth() + 1,
        0
    ).getDate();

    if (day === 1) {
        monthTitle.textContent =
            `Happy New Month! Welcome to ${month} ${year}.`;

        monthMessage.textContent = monthlyMessages[month];

    } else if (day === lastDay) {
        monthTitle.textContent =
            `It's the Final Day of ${month}!`;

        monthMessage.textContent =
            `Finish strong! Make today count and prepare for a fresh beginning.`;

    } else {
        monthTitle.textContent =
            `Welcome to ${month} ${year}.`;

        monthMessage.textContent = monthlyMessages[month];
    }
}
updateMonthlyWishes();

// SHARE MONTHLY WISHES

shareButton.addEventListener("click", async () => {
    const shareText = `${monthTitle.textContent}\n\n${monthMessage.textContent}\n\n— BBK LABS`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "BBK LABS Monthly Wishes",
                text: shareText,
                url: window.location.href
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(
                `${shareText}\n${window.location.href}`
            );
            alert("Monthly wishes copied! Share them with your friends.");
        } catch (error) {
            alert("Unable to copy. Please try again.");
        }
    }
});