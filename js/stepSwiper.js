const slider = document.getElementById('slider__step');
const track = slider.querySelector('.slider-track');
const slides = slider.querySelectorAll('.slide');

const prevBtn = slider.querySelector('.prev');
const nextBtn = slider.querySelector('.next');

let currentIndex = 0;

let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let isDragging = false;

function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function getMaxIndex() {
    return slides.length - getSlidesPerView();
}

function updateSlider() {
    const slideWidth = slides[0].offsetWidth
    currentTranslate = -currentIndex * slideWidth
    prevTranslate = currentTranslate
    track.style.transform = `translateX(${currentTranslate}px)`
    prevBtn.disabled = currentIndex <= 0
    nextBtn.disabled = currentIndex >= getMaxIndex()
    updateDots()
}
const dotsContainer = slider.querySelector('.step__widget__dots')

slides.forEach((_, i) => {
    const dot = document.createElement('div')
    dot.classList.add('dot')
    if (i === 0) dot.classList.add('active')
    dot.addEventListener('click', () => {
        currentIndex = Math.min(i, getMaxIndex())
        updateSlider()
    })
    dotsContainer.appendChild(dot)
})

function updateDots() {
    dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex)
    })
}
nextBtn.addEventListener('click', () => {
    if (currentIndex < getMaxIndex()) {
        currentIndex++;
        updateSlider();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

// TOUCH EVENTS

track.addEventListener('touchstart', touchStart);
track.addEventListener('touchmove', touchMove);
track.addEventListener('touchend', touchEnd);

// MOUSE EVENTS

track.addEventListener('mousedown', touchStart);
track.addEventListener('mousemove', touchMove);
track.addEventListener('mouseup', touchEnd);
track.addEventListener('mouseleave', touchEnd);

function touchStart(event) {
    isDragging = true;

    startX = getPositionX(event);

    track.style.transition = 'none';
}

function touchMove(event) {
    if (!isDragging) return;

    const currentX = getPositionX(event);
    const diff = currentX - startX;

    track.style.transform =
        `translateX(${prevTranslate + diff}px)`;
}

function touchEnd(event) {
    if (!isDragging) return;

    isDragging = false;

    const movedBy =
        getPositionX(event) - startX;

    if (movedBy < -80 && currentIndex < getMaxIndex()) {
        currentIndex++;
    }

    if (movedBy > 80 && currentIndex > 0) {
        currentIndex--;
    }

    track.style.transition = 'transform 0.35s ease';

    updateSlider();
}

function getPositionX(event) {
    return event.type.includes('mouse')
        ? event.pageX
        : event.touches[0]?.clientX ||
        event.changedTouches[0]?.clientX;
}

window.addEventListener('resize', updateSlider);

updateSlider();
