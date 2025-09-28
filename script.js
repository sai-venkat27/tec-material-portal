// Handle Login Button
function login() {
  alert("Login functionality coming soon!");
}

// ---------- 🔹 SLIDER LOGIC ----------
const track = document.querySelector('.ticker__track');
const slides = document.querySelectorAll('.ticker__item');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const dotsContainer = document.createElement('div');
dotsContainer.className = 'ticker__dots';
document.querySelector('.ticker').appendChild(dotsContainer);

let index = 0;
const totalSlides = slides.length;

// Create dot indicators dynamically
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('ticker__dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => moveToSlide(i));
  dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.ticker__dot');

// Move to specific slide
function moveToSlide(i) {
  index = i;
  updateSlide();
}

// Update slide position + dots
function updateSlide() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % totalSlides;
  updateSlide();
});
prevBtn.addEventListener('click', () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlide();
});

let autoSlide = setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlide();
}, 4000);

document.querySelector('.ticker').addEventListener('mouseenter', () => {
  clearInterval(autoSlide);
});
document.querySelector('.ticker').addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    index = (index + 1) % totalSlides;
    updateSlide();
  }, 4000);
});
