
/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


/* =================================
   2. AUTOMATIC COPYRIGHT YEAR
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =================================
   3. ANIMATED LOVE LETTER
================================= */

const envelopeButton = document.getElementById("envelopeButton");
const envelope = document.getElementById("envelope");
const letterMessageWrap = document.getElementById("letterMessageWrap");
const envelopeCaption = document.getElementById("envelopeCaption");

envelopeButton.addEventListener("click", () => {

    const isOpen = envelope.classList.toggle("open");
    envelopeButton.setAttribute("aria-expanded", String(isOpen));
    envelopeButton.setAttribute(
        "aria-label",
        isOpen ? "Close your letter" : "Open your letter"
    );

    if (isOpen) {
        envelopeCaption.textContent = "A little message for you ♡";
        letterMessageWrap.classList.add("open");
        letterMessageWrap.setAttribute("aria-hidden", "false");

    } else {
        envelopeCaption.textContent = "Tap the envelope to open it ♡";
        letterMessageWrap.classList.remove("open");
        letterMessageWrap.setAttribute("aria-hidden", "true");
    }

});


/* =================================
   4. PHOTO GALLERY LIGHTBOX
================================= */

const memoryCards = document.querySelectorAll(".memory-card");
const dragScrollAreas = document.querySelectorAll(".memory-grid, .foodies-slider");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

dragScrollAreas.forEach(grid => {
    let pointerId = null;
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;
    let suppressClick = false;

    grid.addEventListener("pointerdown", event => {
        if (event.pointerType !== "mouse" || event.button !== 0) {
            return;
        }

        pointerId = event.pointerId;
        startX = event.clientX;
        startScrollLeft = grid.scrollLeft;
        isDragging = false;
    });

    document.addEventListener("pointermove", event => {
        if (event.pointerId !== pointerId) {
            return;
        }

        const distance = event.clientX - startX;
        if (!isDragging && Math.abs(distance) > 6) {
            isDragging = true;
            grid.classList.add("is-dragging");
            grid.setPointerCapture(pointerId);
        }

        if (isDragging) {
            grid.scrollLeft = startScrollLeft - distance;
            event.preventDefault();
        }
    });

    const finishDrag = event => {
        if (event.pointerId !== pointerId) {
            return;
        }

        if (isDragging) {
            suppressClick = true;
            setTimeout(() => {
                suppressClick = false;
            }, 0);
            grid.classList.remove("is-dragging");
        }

        pointerId = null;
        isDragging = false;
    };

    document.addEventListener("pointerup", finishDrag);
    document.addEventListener("pointercancel", finishDrag);
    grid.addEventListener("click", event => {
        if (suppressClick) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick = false;
        }
    }, true);
});

memoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const image = card.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = card.dataset.caption;

        lightbox.hidden = false;

    });

});

function closeLightbox() {
    lightbox.hidden = true;
    lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

const foodieSlider = document.getElementById("foodiesSlider");
const foodieSlides = foodieSlider.querySelectorAll(".foodie-slide");
const foodieStatus = document.getElementById("foodiesStatus");
let activeFoodieSlide = 0;

function updateFoodieStatus() {
    foodieStatus.textContent =
        `${activeFoodieSlide + 1} / ${foodieSlides.length}`;
}

function showFoodieSlide(index) {
    activeFoodieSlide =
        (index + foodieSlides.length) % foodieSlides.length;
    foodieSlider.scrollTo({
        left: activeFoodieSlide * foodieSlider.clientWidth,
        behavior: "smooth"
    });
    updateFoodieStatus();
}

document.getElementById("foodiesPrev")
    .addEventListener("click", () => {
        showFoodieSlide(activeFoodieSlide - 1);
    });

document.getElementById("foodiesNext")
    .addEventListener("click", () => {
        showFoodieSlide(activeFoodieSlide + 1);
    });

foodieSlider.addEventListener("scroll", () => {
    const slideIndex = Math.round(
        foodieSlider.scrollLeft / foodieSlider.clientWidth
    );

    if (slideIndex !== activeFoodieSlide) {
        activeFoodieSlide = slideIndex;
        updateFoodieStatus();
    }
}, { passive: true });

foodieSlider.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") {
        event.preventDefault();
        showFoodieSlide(activeFoodieSlide + 1);
    } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showFoodieSlide(activeFoodieSlide - 1);
    }
});

const datePlace = document.getElementById("datePlace");
const datePlanForm = document.getElementById("datePlanForm");
const datePlanResult = document.getElementById("datePlanResult");
const datePlanPlace = document.getElementById("datePlanPlace");
const dateDay = document.getElementById("dateDay");
const dateTime = document.getElementById("dateTime");
const dateDressCode = document.getElementById("dateDressCode");
const datePlanSchedule = document.getElementById("datePlanSchedule");
const datePlanDressCode = document.getElementById("datePlanDressCode");
const datePlanIdea = document.getElementById("datePlanIdea");
const datePlanMapLink = document.getElementById("datePlanMapLink");

const today = new Date();
dateDay.min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

foodieSlides.forEach((slide, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = slide.querySelector("h3").textContent;
    datePlace.appendChild(option);
});

datePlanForm.addEventListener("submit", event => {
    event.preventDefault();

    const selectedSlide = foodieSlides[Number(datePlace.value)];
    if (!selectedSlide) {
        datePlace.reportValidity();
        return;
    }

    datePlanPlace.textContent =
        selectedSlide.querySelector("h3").textContent;
    const [year, month, day] = dateDay.value.split("-").map(Number);
    const selectedDate = new Date(year, month - 1, day, 12);
    const [hours, minutes] = dateTime.value.split(":").map(Number);
    const selectedTime = new Date(2000, 0, 1, hours, minutes);
    datePlanSchedule.textContent =
        `${selectedDate.toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        })} at ${selectedTime.toLocaleTimeString(undefined, {
            hour: "numeric",
            minute: "2-digit"
        })}`;
    datePlanDressCode.textContent =
        `Dress code: ${dateDressCode.value}`;
    datePlanIdea.textContent = selectedSlide.dataset.dateIdea;
    datePlanMapLink.href =
        selectedSlide.querySelector(".foodie-map-link").href;

    datePlanResult.hidden = false;
    datePlanResult.classList.remove("is-visible");
    requestAnimationFrame(() => {
        datePlanResult.classList.add("is-visible");
    });
});

/* =================================
   5. INTERACTIVE MINI QUIZ
================================= */

// You can customize these questions and answers later.

const questions = [
    {
        question: "What's the perfect way to spend a free day?",
        options: [
            "A cozy day at home ☁️",
            "Going on a little adventure 🌷",
            "Eating something delicious 🍰",
            "A little bit of everything ♡"
        ],
        responses: [
            "Cozy days are special too! ♡",
            "Adventure makes beautiful memories!",
            "Good food, good mood! 🍰",
            "The best answer: enjoying the moment!"
        ]
    },
    {
        question: "Which little thing can make a day better?",
        options: [
            "A sweet message 💌",
            "A beautiful sunset 🌅",
            "Favorite music 🎧",
            "A surprise gift 🎀"
        ],
        responses: [
            "A little message can mean a lot. ♡",
            "Sometimes the simplest views are magical.",
            "Music makes everything better!",
            "Who doesn't love a little surprise?"
        ]
    },
    {
        question: "Choose something for our next adventure!",
        options: [
            "A cute coffee date ☕",
            "A little road trip 🚗",
            "Watching the sunset 🌇",
            "Trying something new ✨"
        ],
        responses: [
            "Coffee and good company. Perfect!",
            "Let's make some new memories!",
            "That sounds like a beautiful evening.",
            "New experiences, new stories!"
        ]
    }
];

let currentQuestion = 0;
let quizFinished = false;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizProgress = document.getElementById("quizProgress");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");

function displayQuestion() {
    const question = questions[currentQuestion];

    quizFinished = false;
    quizProgress.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;
    quizQuestion.textContent = question.question;
    quizOptions.replaceChildren();
    quizFeedback.textContent = "";
    nextQuestion.hidden = true;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => {
            quizOptions.querySelectorAll("button").forEach(optionButton => {
                optionButton.disabled = true;
            });
            button.classList.add("correct");
            quizFeedback.textContent =
                question.responses[index];
            nextQuestion.hidden = false;
        });
        quizOptions.appendChild(button);
    });

    nextQuestion.textContent =
        currentQuestion === questions.length - 1 ? "Finish quiz ♡" : "Next question →";
}

nextQuestion.addEventListener("click", () => {
    if (quizFinished) {
        currentQuestion = 0;
        displayQuestion();
    } else if (currentQuestion < questions.length - 1) {
        currentQuestion += 1;
        displayQuestion();
    } else {
        quizFinished = true;
        quizProgress.textContent = "QUIZ COMPLETE";
        quizQuestion.textContent = "You did amazing! ♡";
        quizOptions.replaceChildren();
        quizFeedback.textContent =
            "Thank you for playing this little game. Here's a virtual hug! 🤗";
        nextQuestion.textContent = "Play again";
        nextQuestion.hidden = false;
    }
});

displayQuestion();


/* =================================
   6. FINAL SURPRISE
================================= */

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {

    surpriseMessage.hidden = false;

    surpriseButton.textContent = "Surprise unlocked! ♡";

    surpriseButton.disabled = true;

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =================================
   LAOLA BACKGROUND MUSIC
================================= */

const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicToggle =
    document.getElementById("musicToggle");

const musicIcon =
    document.getElementById("musicIcon");

const musicLabel =
    document.getElementById("musicLabel");

const musicNotice =
    document.getElementById("musicNotice");

const musicPreferenceKey = "backgroundMusicEnabled";
let musicIsPlaying = false;
let musicPlayPending = false;
let musicPlayRequestId = 0;

function updateMusicPlayer(isPlaying) {
    musicIsPlaying = isPlaying;
    musicToggle.classList.toggle("playing", isPlaying);
    musicIcon.textContent = "♫";
    musicLabel.textContent = isPlaying ? "Pause music" : "Play music";
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute(
        "aria-label",
        isPlaying ? "Pause background music" : "Play background music"
    );
}

function saveMusicPreference(isPlaying) {
    try {
        localStorage.setItem(musicPreferenceKey, String(isPlaying));
    } catch (error) {
        console.error("Could not save music preference:", error);
    }
}

async function playBackgroundMusic(isAutoResume = false) {
    const requestId = ++musicPlayRequestId;
    musicPlayPending = true;

    try {
        await backgroundMusic.play();
        if (requestId !== musicPlayRequestId) {
            return false;
        }

        musicPlayPending = false;
        updateMusicPlayer(true);
        musicNotice.textContent = "Now playing for Laola ♡";
        return true;
    } catch (error) {
        if (requestId !== musicPlayRequestId) {
            return false;
        }

        musicPlayPending = false;
        updateMusicPlayer(false);
        musicNotice.textContent = isAutoResume
            ? "Tap Play music to resume; your browser blocked autoplay."
            : "Oops! Please check your music file 🎵";
        console.error("Music playback failed:", error);
        return false;
    }
}

musicToggle.addEventListener("click", async () => {
    if (musicIsPlaying) {
        backgroundMusic.pause();
        updateMusicPlayer(false);
        saveMusicPreference(false);
        musicNotice.textContent = "Music paused ♡";
        return;
    }

    if (musicPlayPending) {
        backgroundMusic.pause();
        musicPlayRequestId++;
        musicPlayPending = false;
    }

    if (await playBackgroundMusic()) {
        saveMusicPreference(true);
    }
});

try {
    if (localStorage.getItem(musicPreferenceKey) === "true") {
        playBackgroundMusic(true);
    }
} catch (error) {
    console.error("Could not read music preference:", error);
}

/* LAOLA RANDOM COMPLIMENTS */

const compliments = [
    "You're illegally cute. This is a serious problem. ♡",
    "Your smile deserves its own fan club.",
    "Breaking news: Laola is still adorable.",
    "You're someone's favorite notification. 💌",
    "If being cute was a competition, you'd win.",
    "Reminder: You're doing better than you think.",
    "Your existence makes the world a little sweeter. 🌷",
    "Official report: 100% certified sweetheart."
];

const complimentButton =
    document.getElementById("complimentButton");

const complimentText =
    document.getElementById("complimentText");

complimentButton.addEventListener("click", () => {

    const randomIndex =
        Math.floor(Math.random() * compliments.length);

    complimentText.textContent =
        compliments[randomIndex];

});
