const reasons = [
  "Because you’re my favorite person to come back to, even after the worst arguments.",
  "Because you always remind me that our bond is bigger than our egos.",
  "Because you make me feel like a queen while still being someone I can completely rely on.",
  "Because I love the way your mind works. Your intelligence and thought process never fail to amaze me.",
  "Because you know how to stand by your values, even when it’s easier to follow the crowd.",
  "Because of how respectfully you see and treat women. It says so much about the person you are.",
  "Because you’re emotionally intelligent enough to understand my silence, my moods, and sometimes even my unspoken feelings.",
  "Because beneath that mature, responsible man is a little boy I want to hug and protect forever.",
  "Because you never think twice before compromising a little if it means making my life easier.",
  "Because you know when to put your ego aside and choose kindness, especially when I’m hurting.",
  "Because somehow, every problem I have becomes a problem you’re determined to solve.",
  "Because you make me feel like I don’t have to figure everything out on my own.",
  "Because I can trust you with a kind of certainty that I’ve never really known how to explain.",
  "Because you have the self-discipline and independent thinking to know who you want to be, regardless of who’s around you.",
  "Because your patience with me makes me feel understood rather than judged.",
  "Because you’re the only person who can make a silly little kiss filter on a video call feel like the cutest thing ever.",
  "Because your good morning texts, good night messages, and random reels make even ordinary days feel special.",
  "Because you understand me in ways I sometimes don’t even understand myself.",
  "Because we can be doing absolutely nothing and I still wouldn’t want to be anywhere else.",
  "Because my biggest dream isn’t some extravagant future with you. It’s simply sharing the same room, the same blanket, and the same everyday life.",
  "Because I want you beside me through every thick and thin, not just the beautiful parts of life.",
  "Because you make the idea of home feel less like a place and more like a person.",
  "Because I get to love both the grown man you are and the little child you sometimes become.",
  "Because even after knowing everything about you, through all our arguments, silly moments, and difficult days, you’re still my favorite person. And I wouldn’t trade the ordinary life with you for anything extraordinary without you."
];

const intro = document.getElementById("intro");
const openSurprise = document.getElementById("openSurprise");
const mainContent = document.getElementById("mainContent");
const video = document.getElementById("birthdayVideo");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const reasonsGrid = document.getElementById("reasonsGrid");
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");
const heartBurst = document.getElementById("heartBurst");

function makeHeartBurst(count = 18) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.45 ? "✦" : "✧";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 20}px`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    heartBurst.appendChild(heart);
    window.setTimeout(() => heart.remove(), 3800);
  }
}

function buildReasonCards() {
  reasonsGrid.innerHTML = "";
  reasons.forEach((reason, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reason-card";
    card.setAttribute("aria-label", `Reveal reason ${index + 1}`);
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <span class="reason-inner">
        <span class="reason-front">
          <span class="reason-number">NO. ${String(index + 1).padStart(2, "0")}</span>
          <strong>One little reason</strong>
          <span class="handwritten">tap to read ✦</span>
        </span>
        <span class="reason-back"><span class="reason-number">✦ ${String(index + 1).padStart(2, "0")} ✦</span><p></p></span>
      </span>`;
    card.querySelector(".reason-back p").textContent = reason;
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      if (flipped) makeHeartBurst(3);
    });
    reasonsGrid.appendChild(card);
  });
}

buildReasonCards();

openSurprise.addEventListener("click", async () => {
  intro.classList.add("is-leaving");
  mainContent.classList.add("is-visible");
  mainContent.removeAttribute("inert");
  document.body.style.overflow = "auto";
  makeHeartBurst(28);
  window.setTimeout(() => intro.setAttribute("aria-hidden", "true"), 1000);

  // Browsers allow media playback after this user click. If either file is missing,
  // the rest of the website still works normally.
  // Unlock the video during this tap, so it may play with sound on scroll (needed on iPhone).
  video.play().catch(() => {});
  video.pause();
  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
  }
  document.getElementById("top").scrollIntoView({ behavior: "smooth" });
});

function setMusicState(isPlaying) {
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicLabel.textContent = isPlaying ? "Pause our song" : "Play our song";
}

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      setMusicState(true);
    } catch (error) {
      musicLabel.textContent = "Add your music file";
    }
  } else {
    music.pause();
    setMusicState(false);
  }
});

music.addEventListener("ended", () => setMusicState(false));
music.addEventListener("pause", () => setMusicState(false));
music.addEventListener("play", () => setMusicState(true));

envelope.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("is-open");
  envelope.setAttribute("aria-expanded", String(isOpen));
  letterContent.hidden = !isOpen;
  if (isOpen) {
    makeHeartBurst(12);
    window.setTimeout(() => letterContent.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  }
});

document.getElementById("closeLetter").addEventListener("click", () => {
  envelope.classList.remove("is-open");
  envelope.setAttribute("aria-expanded", "false");
  letterContent.hidden = true;
});

document.getElementById("backTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Keep the page locked behind the opening screen until the surprise is opened.
document.body.style.overflow = "hidden";

// Cinema: curtains open and the film starts when you scroll to it
const stage = document.getElementById("stage");
let autoPaused = false, userPaused = false, resumeSong = false, showTimer;

new IntersectionObserver(([entry]) => {
  if (!mainContent.classList.contains("is-visible")) return;
  if (entry.intersectionRatio >= 0.6) {
    if (!video.ended) {
      stage.classList.add("is-open");
      document.body.classList.add("showtime"); // lights off before the curtains move
    }
    clearTimeout(showTimer);
    showTimer = setTimeout(() => {
      if (userPaused || video.ended || !video.paused) return;
      video.play().catch(() => {
        video.muted = true; // browser refused sound: play silently
        video.play().catch(() => {});
      });
    }, 4200); // wait for the curtains
  } else if (entry.intersectionRatio < 0.2) {
    clearTimeout(showTimer);
    document.body.classList.remove("showtime");
    if (!video.ended && video.currentTime === 0) stage.classList.remove("is-open");
    if (!video.paused) { autoPaused = true; video.pause(); }
  }
}, { threshold: [0, 0.2, 0.6] }).observe(stage);

// Curtains close when the film ends; tap them to watch again
video.addEventListener("ended", () => stage.classList.remove("is-open"));
stage.addEventListener("click", () => {
  if (!stage.classList.contains("is-open")) video.play().catch(() => {});
});

let filmOn = false;
video.addEventListener("play", () => {
  if (video.paused) return; // only the unlock tap
  filmOn = true;
  userPaused = false;
  stage.classList.add("is-open");
  document.body.classList.add("showtime");
  if (!music.paused) { resumeSong = true; music.pause(); }
});
video.addEventListener("pause", () => {
  if (!filmOn) return;
  filmOn = false;
  if (!autoPaused && !video.ended) userPaused = true;
  autoPaused = false;
  document.body.classList.remove("showtime");
  if (resumeSong) { resumeSong = false; music.play().catch(() => {}); }
});

document.getElementById("wish").addEventListener("click", (e) => {
  document.querySelector(".flame").style.display = "none";
  e.target.textContent = "Wish made. I hope it comes true ✦";
  makeHeartBurst(30);
});