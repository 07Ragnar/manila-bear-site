const io = new IntersectionObserver((entries)=>entries.forEach((e)=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.12});
document.querySelectorAll('.reveal').forEach((el)=>io.observe(el));

const videoModal = document.getElementById('videoModal');
const frame = videoModal.querySelector('iframe');
document.querySelectorAll('.media-card').forEach((card)=>card.addEventListener('click',()=>{
  if(card.dataset.external){ window.open(card.dataset.external, '_blank', 'noopener'); return; }
  if(!card.dataset.video) return;
  frame.src=`${card.dataset.video}?autoplay=1`;
  videoModal.classList.add('open');
}));

const imageModal = document.getElementById('imageModal');
const imageModalImg = imageModal.querySelector('img');
document.querySelectorAll('.masonry img').forEach((img)=>img.addEventListener('click',()=>{imageModalImg.src=img.src;imageModal.classList.add('open');}));

function closeModal(modal){modal.classList.remove('open');if(modal===videoModal)frame.src='';}
document.querySelectorAll('.modal').forEach((modal)=>{modal.querySelector('.modal-close').addEventListener('click',()=>closeModal(modal));modal.addEventListener('click',(e)=>e.target===modal&&closeModal(modal));});

document.getElementById('year').textContent = new Date().getFullYear();

const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click',()=>{const open = menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
menu.querySelectorAll('a').forEach((a)=>a.addEventListener('click',()=>menu.classList.remove('open')));
