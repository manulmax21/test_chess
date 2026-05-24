const tracks = document.querySelectorAll('.ticker__track')

tracks.forEach(track => {
    track.innerHTML += track.innerHTML

    let position = 0
    const speed = 1

    function animate() {
        position -= speed
        if (Math.abs(position) >= track.scrollWidth / 2) {
            position = 0
        }

        track.style.transform = `translateX(${position}px)`
        requestAnimationFrame(animate)
    }

    animate()
})
