const music = document.getElementById("music");
const passwordInput = document.getElementById("password");
const submit = document.getElementById("submit");
const hint = document.getElementById("hint");
const video = document.getElementById("video");
const videoButtons = document.getElementById("videoButtons");
const replayVideo = document.getElementById("replayVideo");
const playKocmoc = document.getElementById("playKocmoc");

const password = "blackhole";
const message = `Hey Merds,

I know you probably hate me a shit ton right now, but I just wanted you to know that I'm sorry and I have deep regret for leaving you, It wasnt my intention to make things between us worse. I just missed what we had, when we enjoyed talking to eachother. And I didn't expect this to effect me so badly, I don't know how you're doing, this is honestly a lot worse than when my ex left me, and I'm just so fucking sorry. I hated knowing you thought of me as a liar, that you didn't want to talk to me, theres genuinley nothing wrong with you, the issue was me getting defensive and this was a selfish choise I made, and I know i wont be able to take it back, but I just want you to know from the deepest part of my heart, that I'm sorry, and that I do love you.

By the way, as a way to prove I'm sorry and maybe for you to trust me more, my name is Mason.`;


let musicStarted = false;
let musicStarting = false;
let musicTransitioning = false;
let wrongTimer;
let fadeFrame;

music.loop = true;
video.loop = false;
video.volume = 1;
video.muted = false;

function playSong() {
    if (musicStarted || musicStarting || musicTransitioning) return;

    musicStarting = true;
    music.playbackRate = 1;
    music.volume = 0;

    music.play().then(() => {
        musicStarting = false;
        musicStarted = true;

        const start = performance.now();

        function fade(time) {
            if (musicTransitioning) return;

            const progress = Math.min((time - start) / 5000, 1);
            music.volume = progress;

            if (progress < 1) {
                fadeFrame = requestAnimationFrame(fade);
            }
        }

        fadeFrame = requestAnimationFrame(fade);
    }).catch(() => {
        musicStarting = false;
    });
}

function transitionMusic() {
    if (musicTransitioning) return;

    musicTransitioning = true;
    cancelAnimationFrame(fadeFrame);

    video.currentTime = 0;
    video.volume = 1;

    video.play().then(() => {
        video.classList.add("show");

        const firstVolume = music.volume;
        const start = performance.now();

        function fade(time) {
            const progress = Math.min((time - start) / 500, 1);

            music.volume = firstVolume * (1 - progress);

            if (progress < 1) {
                fadeFrame = requestAnimationFrame(fade);
            } else {
                music.pause();
                music.currentTime = 0;
            }
        }

        fadeFrame = requestAnimationFrame(fade);
    }).catch(() => {
        musicTransitioning = false;
    });
}

video.addEventListener("timeupdate", () => {
    if (!video.duration || !Number.isFinite(video.duration)) return;

    const remaining = video.duration - video.currentTime;

    if (remaining <= 5) {
        video.volume = Math.max(0, remaining / 5);
    }
});

video.addEventListener("ended", () => {
    video.volume = 0;
    videoButtons.hidden = false;
});

replayVideo.addEventListener("click", () => {
    videoButtons.hidden = true;
    video.pause();
    video.currentTime = 0;
    video.volume = 1;
    video.classList.remove("show");
    void video.offsetWidth;

    video.play().then(() => {
        video.classList.add("show");
    }).catch(() => {
        videoButtons.hidden = false;
    });
});

playKocmoc.addEventListener("click", () => {
    video.pause();
    music.pause();
    music.currentTime = 0;
    music.volume = 0;
    music.playbackRate = 1;
    musicStarted = false;
    musicStarting = false;
    musicTransitioning = false;
    videoButtons.hidden = true;

    music.play().then(() => {
        musicStarted = true;
        const start = performance.now();

        function fade(time) {
            const progress = Math.min((time - start) / 5000, 1);
            music.volume = progress;

            if (progress < 1) {
                fadeFrame = requestAnimationFrame(fade);
            }
        }

        fadeFrame = requestAnimationFrame(fade);
    }).catch(() => {
        videoButtons.hidden = false;
    });
});

function showHint() {
    hint.textContent = "What do I associate with you.";
    hint.classList.remove("show");
    void hint.offsetWidth;
    hint.classList.add("show");
}

function checkPassword() {
    if (passwordInput.classList.contains("correct")) return;

    const entered = passwordInput.value.toLowerCase().replace(/\s/g, "").replace(/s$/, "");

    if (entered === password) {
        passwordInput.classList.remove("wrong");
        submit.classList.add("hidden");
        passwordInput.classList.add("correct");
        passwordInput.disabled = true;

        passwordInput.addEventListener("animationend", () => {
            document.getElementById("passwordScreen").hidden = true;
            document.getElementById("messageScreen").hidden = false;
            document.getElementById("message").textContent = message;

            transitionMusic();
        }, { once: true });
    } else {
        clearTimeout(wrongTimer);
        passwordInput.classList.remove("wrong");
        void passwordInput.offsetWidth;
        passwordInput.classList.add("wrong");

        wrongTimer = setTimeout(() => {
            passwordInput.classList.remove("wrong");
        }, 100);

        showHint();
    }
}

passwordInput.addEventListener("input", () => {
    passwordInput.classList.remove("wrong");
});

document.getElementById("login").addEventListener("submit", event => {
    event.preventDefault();
    playSong();
    checkPassword();
});

setTimeout(playSong, 3000);

document.addEventListener("pointerdown", playSong, { once: true });
document.addEventListener("keydown", playSong, { once: true });
