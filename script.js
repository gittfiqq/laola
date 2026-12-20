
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
   PHOTO GALLERIES — ONE CONSISTENT SLIDER
   No photo popups/lightboxes. All galleries
   use the same card size, arrows, drag and swipe.
================================= */

function setupPhotoCarousel(root, trackSelector, cardSelector, counterSelector) {
    if (!root) return;
    const track = root.querySelector(trackSelector);
    const cards = Array.from(track?.querySelectorAll(cardSelector) || []);
    const prev = root.querySelector(".gallery-prev");
    const next = root.querySelector(".gallery-next");
    const counter = root.parentElement?.querySelector(counterSelector) || root.querySelector(counterSelector);
    if (!track || !cards.length) return;

    const update = () => {
        const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
        let active = 0;
        let nearest = Infinity;
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const distance = Math.abs((rect.left + rect.width / 2) - trackCenter);
            if (distance < nearest) { nearest = distance; active = index; }
        });
        if (counter) counter.textContent =
            `${String(active + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
        if (prev) prev.disabled = track.scrollLeft <= 3;
        if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 3;
    };

    const move = direction => {
        const first = cards[0];
        const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 22;
        const distance = first.getBoundingClientRect().width + gap;
        track.scrollBy({ left: direction * distance, behavior: "smooth" });
    };

    prev?.addEventListener("click", () => move(-1));
    next?.addEventListener("click", () => move(1));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    track.addEventListener("keydown", event => {
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    });

    // Mouse drag on desktop; touch uses native horizontal swipe.
    let down = false, startX = 0, startLeft = 0, dragged = false;
    track.addEventListener("pointerdown", event => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        down = true; dragged = false; startX = event.clientX; startLeft = track.scrollLeft;
        track.classList.add("is-dragging");
    });
    track.addEventListener("pointermove", event => {
        if (!down) return;
        const delta = event.clientX - startX;
        if (Math.abs(delta) > 4) dragged = true;
        if (dragged) track.scrollLeft = startLeft - delta;
    });
    const endDrag = () => {
        if (!down) return;
        down = false;
        track.classList.remove("is-dragging");
        if (dragged) {
            track.dataset.dragged = "true";
            requestAnimationFrame(() => delete track.dataset.dragged);
        }
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("click", event => {
        if (track.dataset.dragged === "true") {
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);

    window.addEventListener("resize", update);
    update();
}

setupPhotoCarousel(document.querySelector(".memory-carousel"), ".memory-grid", ".memory-card", ".gallery-counter");
setupPhotoCarousel(document.querySelector(".about-carousel"), ".about-gallery", ".about-card", ".gallery-counter");
setupPhotoCarousel(document.querySelector(".internship-slider"), ".internship-track", ".internship-photo", "#internshipCounter");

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
   STAGE 13 — LAOLA'S OPEN-ENDED LETTER QUIZ
================================= */
(() => {
    const questions = [
        "What is one little thing that can make your day better, even when everything feels a bit difficult?",
        "What is a memory that you wish you could pause and experience all over again? Tell me why it means so much to you.",
        "When do you feel most like yourself, and what are you usually doing in that moment?",
        "What is something about yourself that you are quietly proud of, even if you don't say it very often?",
        "If we could spend a whole day together with no plans and no deadlines, what would your perfect day look like?",
        "What is one dream or goal you really want to make happen in the next few years?",
        "What kind of little gestures make you feel loved, appreciated, and understood?",
        "When life gets overwhelming, what do you wish the people who care about you would understand?",
        "What is something new you would love for us to try, learn, or experience together?",
        "If you could leave a message for the future version of yourself, what would you want her to remember?"
    ];
    const storageKey = "laolaLetterAnswersV1";
    const flow = document.getElementById("quizFlow");
    const review = document.getElementById("quizReview");
    const letter = document.getElementById("quizLetter");
    if (!flow || !review || !letter) return;

    const progress = document.getElementById("quizProgress");
    const progressFill = document.getElementById("quizProgressFill");
    const questionTitle = document.getElementById("quizQuestion");
    const questionKicker = document.getElementById("quizQuestionKicker");
    const answerInput = document.getElementById("quizAnswer");
    const backButton = document.getElementById("quizBack");
    const nextButton = document.getElementById("nextQuestion");
    const reviewList = document.getElementById("quizReviewList");
    const letterAnswers = document.getElementById("quizLetterAnswers");
    const savedNote = document.getElementById("quizSavedNote");
    let current = 0;
    let answers = Array(questions.length).fill("");

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (Array.isArray(saved)) answers = questions.map((_, i) => typeof saved[i] === "string" ? saved[i] : "");
    } catch (error) {
        console.info("Saved quiz answers could not be loaded.", error);
    }

    function persistAnswers() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(answers));
            if (savedNote) savedNote.textContent = "Saved just now ♡";
        } catch (error) {
            if (savedNote) savedNote.textContent = "Keep this tab open while you write ♡";
        }
    }

    function showQuestion(index) {
        current = Math.max(0, Math.min(questions.length - 1, index));
        flow.hidden = false;
        review.hidden = true;
        letter.hidden = true;
        progress.textContent = `QUESTION ${current + 1} OF ${questions.length}`;
        progressFill.style.width = `${((current + 1) / questions.length) * 100}%`;
        questionKicker.textContent = `A LITTLE MOMENT TO THINK · ${String(current + 1).padStart(2, "0")}`;
        questionTitle.textContent = questions[current];
        answerInput.value = answers[current];
        backButton.disabled = current === 0;
        nextButton.textContent = current === questions.length - 1 ? "Review my answers →" : "Next question →";
    }

    function showReview() {
        answers[current] = answerInput.value;
        persistAnswers();
        flow.hidden = true;
        review.hidden = false;
        letter.hidden = true;
        reviewList.replaceChildren();
        questions.forEach((question, index) => {
            const item = document.createElement("div");
            item.className = "quiz-review-item";
            const label = document.createElement("label");
            label.className = "quiz-review-question";
            label.textContent = `${String(index + 1).padStart(2, "0")}  ${question}`;
            const textarea = document.createElement("textarea");
            textarea.rows = 4;
            textarea.value = answers[index];
            textarea.setAttribute("aria-label", `Your answer to question ${index + 1}`);
            textarea.addEventListener("input", () => {
                answers[index] = textarea.value;
                persistAnswers();
            });
            item.append(label, textarea);
            reviewList.appendChild(item);
        });
    }

    function makeLetter() {
        answers = Array.from(reviewList.querySelectorAll("textarea"), field => field.value);
        persistAnswers();
        letterAnswers.replaceChildren();
        questions.forEach((question, index) => {
            const block = document.createElement("section");
            block.className = "quiz-letter-answer";
            const heading = document.createElement("h4");
            heading.textContent = `${String(index + 1).padStart(2, "0")} · ${question}`;
            const answer = document.createElement("p");
            answer.textContent = answers[index].trim() || "A quiet little space left open for another day. ♡";
            block.append(heading, answer);
            letterAnswers.appendChild(block);
        });
        flow.hidden = true;
        review.hidden = true;
        letter.hidden = false;
        letter.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    answerInput.addEventListener("input", () => {
        answers[current] = answerInput.value;
        persistAnswers();
    });
    backButton.addEventListener("click", () => {
        answers[current] = answerInput.value;
        persistAnswers();
        showQuestion(current - 1);
    });
    nextButton.addEventListener("click", () => {
        answers[current] = answerInput.value;
        persistAnswers();
        if (current < questions.length - 1) showQuestion(current + 1);
        else showReview();
    });
    document.getElementById("quizReviewBack").addEventListener("click", () => showQuestion(questions.length - 1));
    document.getElementById("quizFinish").addEventListener("click", makeLetter);
    document.getElementById("quizEditAnswers").addEventListener("click", showReview);
    document.getElementById("quizPrint").addEventListener("click", () => {
        // Keep the generated letter visible on the page; the print-only CSS changes
        // what is sent to the printer without replacing or navigating the website.
        document.body.classList.add("printing-quiz-letter");
        window.print();
    });
    document.getElementById("quizStartOver").addEventListener("click", () => {
        if (!window.confirm("Start a new letter? This will clear the answers saved on this device.")) return;
        answers = Array(questions.length).fill("");
        current = 0;
        try { localStorage.removeItem(storageKey); } catch (error) { /* storage may be unavailable */ }
        showQuestion(0);
        flow.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    showQuestion(0);
})();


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


/* LAOLA SEQUENTIAL COMPLIMENTS */

const compliments = [
    "You're illegally cute. This is a serious problem. ♡",
    "Your smile deserves its own fan club.",
    "Breaking news: Laola is still adorable.",
    "You're someone's favorite notification. 💌",
    "If being cute was a competition, you'd win.",
    "Reminder: You're doing better than you think.",
    "Your existence makes the world a little sweeter. 🌷",
    "Official report: 100% certified sweetheart.",
    "Love You Honey."
];

const complimentButton = document.getElementById("complimentButton");
const complimentText = document.getElementById("complimentText");

let complimentIndex = 0;

complimentButton.addEventListener("click", () => {
    complimentText.textContent = compliments[complimentIndex];

    complimentIndex = (complimentIndex + 1) % compliments.length;
});



/* =================================
   LAOLA STAGE 3 — SCROLL EXPERIENCE
================================= */

(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = document.querySelectorAll(
        ".intro, .letter-section, .memories, .foodies-section, .date-plan-section, .quiz-section, .surprise-section, .compliment-box"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {
        document.body.classList.add("motion-ready");
        revealTargets.forEach((element, index) => {
            element.classList.add("reveal-on-scroll");
            if (index % 3 === 1) element.dataset.reveal = "left";
            if (index % 3 === 2) element.dataset.reveal = "right";
        });

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

        revealTargets.forEach(element => revealObserver.observe(element));
    }

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = '<span class="scroll-progress__bar"></span>';
    document.body.appendChild(progress);
    const progressBar = progress.querySelector(".scroll-progress__bar");
    let ticking = false;

    const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
        ticking = false;
    };

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(updateProgress);
            ticking = true;
        }
    }, { passive: true });
    updateProgress();
})();


/* =================================
   LAOLA STAGE 3 — MUSIC FADE
================================= */

(() => {
    const audio = document.getElementById("backgroundMusic");
    const toggle = document.getElementById("musicToggle");
    const icon = document.getElementById("musicIcon");
    const label = document.getElementById("musicLabel");
    const notice = document.getElementById("musicNotice");
    if (!audio || !toggle || !icon || !label || !notice) return;

    const targetVolume = 0.85;
    let fadeTimer = null;
    let playing = false;
    let pending = false;
    let request = 0;

    const updateButton = state => {
        playing = state;
        toggle.classList.toggle("playing", state);
        icon.textContent = "♫";
        label.textContent = state ? "Pause music" : "Play music";
        toggle.setAttribute("aria-pressed", String(state));
        toggle.setAttribute("aria-label", state ? "Pause background music" : "Play background music");
    };

    const fadeTo = (destination, afterFade) => {
        window.clearInterval(fadeTimer);
        const start = audio.volume;
        const steps = 20;
        let step = 0;
        fadeTimer = window.setInterval(() => {
            step += 1;
            audio.volume = Math.max(0, Math.min(1, start + (destination - start) * (step / steps)));
            if (step >= steps) {
                window.clearInterval(fadeTimer);
                audio.volume = destination;
                if (afterFade) afterFade();
            }
        }, 45);
    };

    const play = async (automatic = false) => {
        const thisRequest = ++request;
        pending = true;
        window.clearInterval(fadeTimer);
        audio.volume = 0;
        try {
            await audio.play();
            if (thisRequest !== request) return;
            pending = false;
            updateButton(true);
            notice.textContent = "Now playing for Laola ♡";
            fadeTo(targetVolume);
            try { localStorage.setItem("backgroundMusicEnabled", "true"); } catch (_) {}
        } catch (error) {
            if (thisRequest !== request) return;
            pending = false;
            updateButton(false);
            notice.textContent = automatic
                ? "Tap Play music to resume; your browser blocked autoplay."
                : "Oops! Please check your music file 🎵";
        }
    };

    toggle.addEventListener("click", () => {
        if (playing || pending) {
            request += 1;
            pending = false;
            fadeTo(0, () => audio.pause());
            updateButton(false);
            notice.textContent = "Music paused ♡";
            try { localStorage.setItem("backgroundMusicEnabled", "false"); } catch (_) {}
        } else {
            play(false);
        }
    });

    audio.volume = 0;
    updateButton(false);
    try {
        if (localStorage.getItem("backgroundMusicEnabled") === "true") play(true);
    } catch (_) {}
})();

window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-quiz-letter");
});


/* =================================
   STAGE 4 — PERSONALIZED WELCOME + STATUS GATE
================================= */
const welcomeOverlay = document.getElementById("welcomeOverlay");
const welcomeForm = document.getElementById("welcomeForm");
const visitorNameInput = document.getElementById("visitorNameInput");
const visitorGreeting = document.getElementById("visitorGreeting");
const surpriseGreeting = document.getElementById("surpriseGreeting");
const surprisePersonalMessage = document.getElementById("surprisePersonalMessage");
const statusOverlay = document.getElementById("statusOverlay");
const statusOptions = document.getElementById("statusOptions");
const takenButton = document.getElementById("takenButton");
const singleButton = document.getElementById("singleButton");
const statusFeedback = document.getElementById("statusFeedback");

const visitorSessionKeys = {
    name: "laolaVisitorName",
    entered: "laolaWelcomeCompleted"
};

function saveVisitorName(name) {
    try { sessionStorage.setItem(visitorSessionKeys.name, name); } catch (_) { /* storage may be unavailable */ }
}

function getVisitorName() {
    try { return sessionStorage.getItem(visitorSessionKeys.name) || ""; } catch (_) { return ""; }
}

function hasCompletedWelcome() {
    try { return sessionStorage.getItem(visitorSessionKeys.entered) === "true"; } catch (_) { return false; }
}

function personalizeWebsite(name) {
    if (visitorGreeting) visitorGreeting.textContent = name || "beautiful";
    if (surpriseGreeting) surpriseGreeting.textContent = `${name || "You"}, you are someone's favorite person.`;
    if (surprisePersonalMessage) surprisePersonalMessage.textContent = `I hope you never forget how wonderful you are${name ? `, ${name}` : ""}.`;
}

const returningVisitorName = getVisitorName();
if (hasCompletedWelcome()) {
    // Keep the visitor inside the website if the browser restores or reloads it after printing.
    personalizeWebsite(returningVisitorName);
    welcomeOverlay?.remove();
    statusOverlay?.remove();
    document.body.classList.remove("welcome-open");
} else if (returningVisitorName) {
    // If the page reloads between the name step and status step, resume at the status question.
    personalizeWebsite(returningVisitorName);
    welcomeOverlay?.remove();
    if (statusOverlay) {
        statusOverlay.inert = false;
        statusOverlay.setAttribute("aria-hidden", "false");
        statusOverlay.classList.add("is-visible");
    }
    document.body.classList.add("welcome-open");
} else {
    document.body.classList.add("welcome-open");
}

welcomeForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const visitorName = visitorNameInput.value.trim().replace(/\s+/g, " ");
    if (!visitorName) {
        visitorNameInput.focus();
        return;
    }

    saveVisitorName(visitorName);
    personalizeWebsite(visitorName);

    // Move to the relationship-status screen before revealing the website.
    welcomeOverlay.classList.add("is-leaving");
    window.setTimeout(() => {
        welcomeOverlay.remove();
        statusOverlay.inert = false;
        statusOverlay.setAttribute("aria-hidden", "false");
        statusOverlay.classList.add("is-visible");
        singleButton.focus({ preventScroll: true });
    }, 550);
});

// The SINGLE button playfully escapes every attempt. It stays inside its card.
let singleAttempts = 0;
singleButton?.addEventListener("click", () => {
    singleAttempts += 1;
    const area = statusOptions.getBoundingClientRect();
    const button = singleButton.getBoundingClientRect();
    const maxX = Math.max(0, area.width - button.width);
    const maxY = Math.max(0, area.height - button.height);
    const currentX = singleButton.offsetLeft;
    const currentY = singleButton.offsetTop;
    let nextX = currentX;
    let nextY = currentY;

    for (let attempt = 0; attempt < 8; attempt += 1) {
        nextX = Math.random() * maxX;
        nextY = Math.random() * maxY;
        if (Math.hypot(nextX - currentX, nextY - currentY) > 55) break;
    }

    singleButton.style.left = `${nextX}px`;
    singleButton.style.top = `${nextY}px`;
    singleButton.classList.add("is-dodging");

    const messages = [
        "Oops! That answer seems a little shy. 😳",
        "Are you really sure about that? 🤨",
        "The button knows something you don't. 👀",
        "Nope, not letting you choose that one! 😂",
        "Hint: the green one is waiting for you. 💚"
    ];
    statusFeedback.textContent = messages[Math.min(singleAttempts - 1, messages.length - 1)];
});

takenButton?.addEventListener("click", () => {
    statusFeedback.textContent = "YAY! I knew it! Welcome in. 💗";
    takenButton.disabled = true;
    singleButton.disabled = true;
    try { sessionStorage.setItem(visitorSessionKeys.entered, "true"); } catch (_) { /* storage may be unavailable */ }
    statusOverlay.classList.add("is-leaving");
    document.body.classList.remove("welcome-open");
    window.setTimeout(() => statusOverlay.remove(), 600);

    // Start the existing music only after the visitor chooses TAKEN.
    if (typeof playBackgroundMusic === "function") {
        playBackgroundMusic(true);
    }
});

if (!hasCompletedWelcome() && !returningVisitorName) visitorNameInput?.focus();
