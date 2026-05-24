const slider = document.getElementById('slider__candidate')
const track = slider.querySelector('.slider-track')
const slides = slider.querySelectorAll('.slide')
const prevBtns = slider.querySelectorAll('.prev')
const nextBtns = slider.querySelectorAll('.next')
const numDesktop = slider.querySelector('.candidate__widget__title__num--desktop')
const numMobile = slider.querySelector('.candidate__widget__title__num--mobile')

let currentIndex = 0
let startX = 0
let currentTranslate = 0
let prevTranslate = 0
let isDragging = false

function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1
    if (window.innerWidth <= 1024) return 2
    return 3
}

function getMaxIndex() {
    return slides.length - getSlidesPerView()
}

function updateCounter() {
    const perView = getSlidesPerView()

    if (numDesktop) {
        const spans = numDesktop.querySelectorAll('span')
        spans[0].textContent = Math.min(currentIndex + perView, slides.length)
        spans[1].textContent = '/' + slides.length
    }

    if (numMobile) {
        const spans = numMobile.querySelectorAll('span')
        spans[0].textContent = currentIndex + 1
        spans[1].textContent = '/' + slides.length
    }
}

function updateSlider() {
    const slideWidth = slides[0].offsetWidth
    currentTranslate = -currentIndex * slideWidth
    prevTranslate = currentTranslate
    track.style.transform = `translateX(${currentTranslate}px)`
    prevBtns.forEach(btn => btn.disabled = currentIndex <= 0)
    nextBtns.forEach(btn => btn.disabled = currentIndex >= getMaxIndex())
    updateCounter()
}

nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (currentIndex < getMaxIndex()) { currentIndex++; updateSlider() }
    })
})

prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (currentIndex > 0) { currentIndex--; updateSlider() }
    })
})

track.addEventListener('touchstart', touchStart)
track.addEventListener('touchmove', touchMove)
track.addEventListener('touchend', touchEnd)
track.addEventListener('mousedown', touchStart)
track.addEventListener('mousemove', touchMove)
track.addEventListener('mouseup', touchEnd)
track.addEventListener('mouseleave', touchEnd)

function touchStart(event) {
    isDragging = true
    startX = getPositionX(event)
    track.style.transition = 'none'
}

function touchMove(event) {
    if (!isDragging) return
    const diff = getPositionX(event) - startX
    track.style.transform = `translateX(${prevTranslate + diff}px)`
}

function touchEnd(event) {
    if (!isDragging) return
    isDragging = false
    const movedBy = getPositionX(event) - startX
    if (movedBy < -80 && currentIndex < getMaxIndex()) currentIndex++
    if (movedBy > 80 && currentIndex > 0) currentIndex--
    track.style.transition = 'transform 0.35s ease'
    updateSlider()
}

function getPositionX(event) {
    return event.type.includes('mouse')
        ? event.pageX
        : event.touches[0]?.clientX || event.changedTouches[0]?.clientX
}

window.addEventListener('resize', () => {
    currentIndex = 0
    updateSlider()
})

updateSlider()
