let index = 0;
const slides = document.querySelectorAll('.slides img');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let slideInterval = setInterval(nextSlide, 3000);
const slideContainer = document.querySelector('.slide-container');

console.log(slides[index]);

activeDot(index);

nextBtn.addEventListener('click', () => {
  nextSlide();
})

prevBtn.addEventListener('click', () => {
  prevSlide();
})

function nextSlide(){
  slides[index].style.animation = 'next1 0.5s ease forwards';
  if(index >= slides.length - 1){
    index = 0;
  } else {
    index++;
  }
  slides[index].style.animation = 'next2 0.5s ease forwards';
  activeDot(index)
}

function prevSlide(){
  slides[index].style.animation = 'prev1 0.5s ease forwards';
  if(index <= 0){
    index = slides.length - 1;
  } else{
    index--;
  }
  slides[index].style.animation = 'prev2 0.5s ease forwards';
  activeDot(index)
}

slideContainer.addEventListener('mouseover', () => {
  clearInterval(slideInterval);
})

slideContainer.addEventListener('mouseout', () => {
  slideInterval = setInterval(nextSlide, 3000);
})

function activeDot(index){
  dots.forEach(dot => {
    dot.classList.remove('active');
  });
  dots[index].classList.add('active');
}