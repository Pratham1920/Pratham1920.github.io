// Typing effect
const typingEl = document.getElementById('typing');
const phrases = ['Graphic Designer','Photographer','Editor'];
let p = 0, i = 0, deleting = false;
function type(){
  const current = phrases[p];
  typingEl.textContent = current.slice(0, i);
  if(!deleting && i < current.length){ i++; setTimeout(type, 80); return }
  if(!deleting && i === current.length){ deleting = true; setTimeout(type, 1200); return }
  if(deleting && i > 0){ i--; setTimeout(type, 35); return }
  if(deleting && i === 0){ deleting = false; p = (p+1) % phrases.length; setTimeout(type, 200); return }
}
type();

// Scroll reveal
const sections = document.querySelectorAll('.section');
const reveal = () => {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if(rect.top < triggerBottom){
      section.classList.add('show');
    }
  });
};
window.addEventListener('scroll', reveal);
reveal();

// Dark/Light toggle
const toggleBtn = document.getElementById('toggle-mode');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  toggleBtn.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

// Scroll progress bar
const progressBar = document.querySelector('.progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  const percent = (scrollTop / height) * 100;
  progressBar.style.width = percent + "%";
});

// Lightbox for gallery
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = item.src;
  });
});
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});
lightbox.addEventListener('click', (e) => {
  if(e.target !== lightboxImg) lightbox.style.display = 'none';
});

// Contact form (EmailJS placeholder)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Form submitted! (Connect EmailJS for real emails)');
});
