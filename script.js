
// Music
function playMusic() {
  const music = document.getElementById('background-music');
  music.play().catch(() => console.log("Audio playback requires user interaction."));
}
window.addEventListener('DOMContentLoaded', playMusic);
document.body.addEventListener('click', playMusic, { once: true });

// Countdown
const timer = document.getElementById('timer');
const second = 1000, minute = second*60, hour = minute*60, day = hour*24;
let countDown = new Date('Oct 6, 2025 00:00:00').getTime();

let x = setInterval(() => {
  let now = new Date().getTime();
  let distance = countDown - now;

  if(distance >= 0) {
    document.getElementById('days').innerText = Math.floor(distance / day);
    document.getElementById('hours').innerText = Math.floor((distance % day) / hour);
    document.getElementById('minutes').innerText = Math.floor((distance % hour) / minute);
    document.getElementById('seconds').innerText = Math.floor((distance % minute) / second);
  } else {
    clearInterval(x);
    timer.classList.add('d-none');
    confetti();
    showSlideOne();
  }
}, second);

// Skip countdown
document.getElementById('skipBtn').addEventListener('click', () => {
  clearInterval(x);
  timer.classList.add('d-none');
  confetti();
  showSlideOne();
});

// Slides
function showSlideOne(){
  const slideSatu = document.getElementById('slideSatu');
  const tap = document.getElementById('tap');
  slideSatu.classList.remove('d-none');
  setTimeout(()=> {
    tap.classList.remove('d-none');
    document.body.addEventListener('click', showSlideTwo, { once: true });
  }, 2000);
}

function showSlideTwo(){
  const slideSatu = document.getElementById('slideSatu');
  const slideDua = document.getElementById('slideDua');
  const tap = document.getElementById('tap');

  slideSatu.classList.replace('animate__slideInDown','animate__backOutDown');
  setTimeout(()=> slideSatu.classList.add('d-none'),1000);

  slideDua.classList.remove('d-none');

  // TypeIt for slide 2
  new TypeIt("#teks1", {
    strings: [
      "To my little one! You are one of the greatest blessings in my life, and I feel lucky to know someone as kind, pure, and wonderful as you. Your presence makes every moment brighter, and your gentle heart is a reminder of how special you truly are. On this day, I wish you endless happiness, laughter that never fades, and dreams that come true, because you deserve all the love and joy in the world."
    ],
    startDelay: 2000,
    speed: 75
  }).go();

  setTimeout(()=> {
    tap.classList.remove('d-none');
    document.body.addEventListener('click', ()=>{
      slideDua.classList.replace('animate__zoomInDown','animate__fadeOutLeft');
      slideDua.classList.remove('animate__delay-2s','animate__slow');
      tap.classList.add('d-none');
      setTimeout(()=> {
        slideDua.remove();
        showSlideThree();
      },1000);
    }, {once:true});
  },4000);
}

function showSlideThree(){
  const slideTiga = document.getElementById('slideTiga');
  const tap = document.getElementById('tap');
  slideTiga.classList.remove('d-none');

  // TypeIt for slide 3
  new TypeIt("#teks2", {
    strings: [
      "As you celebrate, may every moment be filled with peace, love, and blessings that follow you throughout the year. Always remember how much light and positivity you bring into the world just by being yourself. Happy Birthday once again, my kuttymaa-may this day and every day ahead be as magical as you are. May you always stay happy, and may I always be there to take care of you…"
    ],
    startDelay: 2000,
    speed: 75
  }).go();

  setTimeout(()=> {
    tap.classList.remove('d-none');
    document.body.addEventListener('click', ()=>{
      slideTiga.classList.replace('animate__fadeInRight','animate__fadeOut');
      tap.remove();
      setTimeout(()=> {
        slideTiga.remove();
        showSlideFour();
      },1000);
    }, {once:true});
  },2000);
}

function getRandomPosition(element){
  const maxY = window.innerHeight - element.offsetHeight;
  const maxX = window.innerWidth - element.offsetWidth;
  return [Math.floor(Math.random() * maxY), Math.floor(Math.random() * maxX)];
}

function showSlideFour(){
  const slideEmpat = document.getElementById('slideEmpat');
  slideEmpat.classList.remove('d-none');

  const btnNo = document.getElementById('no');
  const btnYes = document.getElementById('yes');

  btnNo.addEventListener('click', ()=>{
    const [top,left] = getRandomPosition(slideEmpat);
    slideEmpat.style.top = top + 'px';
    slideEmpat.style.left = left + 'px';
  });

  btnYes.addEventListener('click', ()=>{
    slideEmpat.classList.replace('animate__fadeInDown','animate__bounceOut');
    setTimeout(()=>{
      slideEmpat.remove();
      showSlideFive();
    },1000);
  }, {once:true});
}

function showSlideFive(){
  const slideLima = document.getElementById('slideLima');
  const thanks = document.getElementById('trims');
  slideLima.classList.remove('d-none');

  // TypeIt for final thanks
  new TypeIt("#trims", {
    strings: ["Thank you."],
    startDelay: 1000,
    speed: 100
  }).go();

  setTimeout(()=> thanks.classList.remove('d-none'),1000);

  slideLima.addEventListener('animationend', ()=>{
    slideLima.classList.replace('animate__bounceIn','animate__fadeOut');
    thanks.classList.add('animate__animated','animate__fadeOut','animate__delay-3s');
    setTimeout(()=>{
      slideLima.remove();
      thanks.remove();
    },6000);
  }, {once:true});
}

// Confetti placeholder
function confetti(){
  console.log("Confetti function triggered!");
}
