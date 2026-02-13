const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Logic to make No btn to move
noBtn.addEventListener("click", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * 2 * Math.PI;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});


// YES is clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "YAYYYYY I LOVEEE YOUU SOOO MUCHH MUNCHKINN"

    catImg.src = "cat_dance.gif";

    buttons.style.display = "none";
    finalText.style.display = "block";
    finalText.textContent = "i CANNOT WAITTT TO SEEE YOUUUUUUU YOUR THE GREATEST THING THAT HAS EVER HAPPENED TO ME, EVERSINCE I MET YOU IVE BEEN THE MOST HAPPIEST PERSON EVER I LOVE YOUR GORGEUOS SMILE, YOUR AMAZING PERSONALITY, YOUR KIND HEART, YOUR FASHION SENSE AND EVERYTHINGGG ABOUTTTT YOUUUUUU JUST KNOWWWW THAT IF YOU ALWAYS NEED SOMETHING OR JUST WANNA TALK IM ALWAYS HERE FOR YOUUUU IM ONE CALL AWAY AND ILL ALWAYS ANSWER, I LOVE YOUUUU SOOOO MUCHH MUNCHKINNN <3 <3 <3";
});