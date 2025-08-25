// =======================
// 1. منوی موبایل حرفه‌ای
// =======================
const nav = document.querySelector('.nav__row');
const navToggleBtn = document.createElement('button');
navToggleBtn.innerText = '☰ دسته‌ها';
navToggleBtn.className = 'nav-toggle';
nav.parentElement.prepend(navToggleBtn);

navToggleBtn.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// =======================
// 2. اسلایدشو بنر حرفه‌ای
// =======================
const slides = [
  'https://picsum.photos/id/1015/1600/500',
  'https://picsum.photos/id/1016/1600/500',
  'https://picsum.photos/id/1018/1600/500'
];

let currentSlide = 0;
const heroSection = document.querySelector('.hero');

function showSlide(index){
  heroSection.style.background = `linear-gradient(180deg,#fff,#fff 40%,#fff0), url('${slides[index]}') center/cover no-repeat`;
}

// نمایش اولیه
showSlide(currentSlide);

// خودکار هر 5 ثانیه عوض شود
let slideInterval = setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// اضافه کردن دکمه قبلی/بعدی
const prevBtn = document.createElement('button');
const nextBtn = document.createElement('button');
prevBtn.innerText = '←'; nextBtn.innerText = '→';
[prevBtn, nextBtn].forEach(btn => {
  btn.style.cssText = 'position:absolute; top:50%; transform:translateY(-50%); font-size:24px; background:rgba(0,0,0,0.4); color:#fff; border:none; padding:8px 12px; cursor:pointer;';
});
prevBtn.style.left = '16px';
nextBtn.style.right = '16px';
heroSection.append(prevBtn, nextBtn);

prevBtn.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});
nextBtn.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

// =======================
// 3. سبد خرید حرفه‌ای
// =======================
let cart = [];
const actionsNav = document.querySelector('.actions');
const cartDisplay = document.createElement('span');
cartDisplay.className = 'cart-count';
cartDisplay.innerText = '0';
cartDisplay.style.cssText = 'background:var(--primary); color:#fff; border-radius:50%; padding:2px 8px; margin-left:4px; font-size:12px;';
actionsNav.children[1].appendChild(cartDisplay);

function updateCartDisplay(){
  cartDisplay.innerText = cart.length;
}

document.querySelectorAll('.card').forEach(card => {
  const btn = document.createElement('button');
  btn.innerText = 'افزودن به سبد';
  btn.className = 'add-to-cart';
  btn.style.cssText = 'margin:8px; padding:6px 12px; border:none; background:var(--primary); color:#fff; border-radius:8px; cursor:pointer;';
  card.appendChild(btn);

  btn.addEventListener('click', () => {
    const title = card.querySelector('.card__title a').innerText;
    const price = card.querySelector('.card__price span').innerText;
    cart.push({ title, price });
    updateCartDisplay();
    btn.innerText = 'افزوده شد';
    btn.disabled = true;
  });
});

// =======================
// 4. Smooth Scroll به بالا
// =======================
const backTop = document.createElement('button');
backTop.innerText = '↑';
backTop.style.cssText = 'position:fixed; bottom:20px; right:20px; padding:10px 12px; font-size:20px; border:none; border-radius:50%; background:var(--primary); color:#fff; cursor:pointer; display:none;';
document.body.appendChild(backTop);

window.addEventListener('scroll', () => {
  backTop.style.display = window.scrollY > 200 ? 'block' : 'none';
});
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =======================
// 5. ریسپانسیو منو (CSS جاوااسکریپت کمکی)
// =======================
window.addEventListener('resize', () => {
  if(window.innerWidth > 768){
    nav.style.display = 'flex';
    nav.classList.remove('show');
  } else if(!nav.classList.contains('show')){
    nav.style.display = 'none';
  }
});