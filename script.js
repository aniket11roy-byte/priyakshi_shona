const slides = document.querySelectorAll('.slide');
const mainPage = document.getElementById('main-page');
const audio = document.getElementById('birthday-music');
const balloonContainer = document.querySelector('.balloon-container');
const sparkleContainer = document.querySelector('.effect-sparkle');
const heartsContainer = document.querySelector('.animated-hearts');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active-slide', i === index);
  });
}

// Slide navigation
document.getElementById('btn-ready-yes').onclick = () => {
  currentSlide = 1; showSlide(currentSlide);
};
document.getElementById('btn-ready-no').onclick = () => {
  currentSlide = 3; showSlide(3);
  setTimeout(() => {
    document.getElementById('slides-container').style.display = 'none';
  }, 3500);
};
document.getElementById('btn-turn-on').onclick = () => {
  document.body.style.background = 'linear-gradient(120deg, #ffc0fd 0%, #ffd6e0 50%, #ffb0c9 100%)';
  mainPage.style.boxShadow = "0 0 70px #f63b9955";
  launchBalloons();
  launchSparkles();
  launchHearts();
  setTimeout(() => { currentSlide = 2; showSlide(currentSlide); }, 700);
};
document.getElementById('btn-music-yes').onclick = () => {
  document.getElementById('slides-container').style.display = 'none';
  mainPage.classList.remove('hidden');
  setTimeout(() => { audio.play(); }, 400);
};
document.getElementById('btn-music-no').onclick = () => {
  document.getElementById('slides-container').style.display = 'none';
  mainPage.classList.remove('hidden');
};

// Balloons
function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = `${Math.random() * 90}vw`;
  balloon.style.animationDuration = `${6 + Math.random() * 4}s`;
  balloon.style.animationDelay = `${Math.random() * 2}s`;
  balloonContainer.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}
function launchBalloons() { for(let i = 0; i < 12; i++) setTimeout(createBalloon, i * 500); }

// Sparkles effect
function createSparkle() {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.top = (Math.random() * 88 + 4) + 'vh';
  sparkle.style.left = (Math.random() * 85 + 5) + 'vw';
  sparkleContainer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1400);
}
function launchSparkles() { for(let i=0;i<20;i++) setTimeout(createSparkle,i*120); }

// Hearts effect
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = `${Math.random()*96}vw`;
  heart.style.top = '100vh';
  heart.style.animationDuration = `${3.6 + Math.random()*2.4}s`;
  heartsContainer.appendChild(heart);
  setTimeout(()=>heart.remove(),5000);
}
function launchHearts() { for(let i=0;i<17;i++) setTimeout(createHeart,i*130); }

showSlide(currentSlide);
