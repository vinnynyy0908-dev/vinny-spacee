// script.js

// LOADER

window.addEventListener("load", ()=>{

  setTimeout(()=>{

    document.getElementById("loader").style.opacity = "0";

    setTimeout(()=>{

      document.getElementById("loader").style.display = "none";

    },1000);

  },1500);

});

// QUOTES

const quotes = [

  "the moon understands what it means to be alone.",

  "late nights create the deepest thoughts.",

  "we're all just stars trying to survive the dark.",

  "some people are storms disguised as humans.",

  "space feels lonely, yet beautiful."

];

function changeQuote(){

  const random =
  Math.floor(Math.random() * quotes.length);

  document.getElementById("quote-text").innerText =
  quotes[random];

}

// CLOCK

function updateClock(){

  const now = new Date();

  const time =
  now.toLocaleTimeString();

  document.getElementById("clock").innerText =
  time;

}

setInterval(updateClock,1000);

updateClock();

// SECRET MESSAGE

function showSecret(){

  document.getElementById("secret-text").innerText =
  "you survived every bad day until today ✨";

}

// DARK LIGHT MODE

const toggle =
document.getElementById("theme-toggle");

toggle.onclick = ()=>{

  document.body.classList.toggle("light");

};

// CUSTOM CURSOR

const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});

// GUESTBOOK

function addMessage(){

  const input =
  document.getElementById("guest-input");

  const messages =
  document.getElementById("messages");

  if(input.value.trim() !== ""){

    const div =
    document.createElement("div");

    div.classList.add("message-item");

    div.innerText = input.value;

    messages.prepend(div);

    input.value = "";

  }

}

// DIARY

function openDiary(){

  document.getElementById("diary-text").innerText =
  "sometimes i wonder if the stars ever feel lonely too.";

function toggleMusic(){

  const music =
  document.getElementById("bg-music");

  const button =
  document.getElementById("music-btn");

  if(music.paused){

    music.play();

    button.innerText =
    "pause music";

  }else{

    music.pause();

    button.innerText =
    "play music";

  }

// RANDOM LOADING TEXT

const loadingTexts = [

  "searching stars...",
  "opening memories...",
  "entering vinny's universe...",
  "loading midnight thoughts...",
  "finding moonlight..."

];

const loaderText =
document.querySelector(".loader-content p");

loaderText.innerText =

loadingTexts[
Math.floor(
Math.random()*loadingTexts.length
)
];
}
}