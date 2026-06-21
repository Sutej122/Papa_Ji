document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Mobile Touch Engine ---
    const swiper = new Swiper(".mySwiper", {
        effect: "cards",
        grabCursor: true,
        centeredSlides: true,
        speed: 700, 
        resistanceRatio: 0.5, 
        cardsEffect: {
            perSlideOffset: 14, 
            perSlideRotate: 2.5,  
            slideShadows: true, 
        },
    });

    // --- 2. Mobile-Safe Audio Engine ---
    const audio = document.getElementById("bg-music");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const playIcon = document.getElementById("play-icon");
    const pauseIcon = document.getElementById("pause-icon");
    const progress = document.getElementById("progress");

    // Function to start music
    const startMusic = () => {
        if (audio.paused) {
            audio.play().then(() => {
                playIcon.style.display = "none";
                pauseIcon.style.display = "block";
            }).catch(e => console.log("User interaction required for audio."));
        }
    };

    // Auto-play trigger: The first time the user touches the screen, start the music
    document.body.addEventListener('touchstart', startMusic, { once: true });
    document.body.addEventListener('click', startMusic, { once: true });

    playPauseBtn.addEventListener("click", (e) => {
        e.stopPropagation(); 
        
        if (audio.paused) {
            audio.play().then(() => {
                playIcon.style.display = "none";
                pauseIcon.style.display = "block";
            });
        } else {
            audio.pause();
            playIcon.style.display = "block";
            pauseIcon.style.display = "none";
        }
    });

    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progress.style.width = percent + "%";
        }
    });

    audio.addEventListener("ended", () => {
        playIcon.style.display = "block";
        pauseIcon.style.display = "none";
        progress.style.width = "0%";
    });

    // --- 3. Text Box Modal Logic ---
    const textBoxes = document.querySelectorAll(".text-box");
    const modal = document.getElementById("text-modal");
    const modalContent = document.getElementById("modal-content");
    const modalClose = document.getElementById("modal-close");

    textBoxes.forEach(box => {
        box.addEventListener("click", (e) => {
            e.stopPropagation(); 
            
            const clonedContent = box.cloneNode(true);
            const hint = clonedContent.querySelector(".expand-hint");
            if(hint) hint.remove();

            modalContent.innerHTML = clonedContent.innerHTML;
            modal.classList.add("show");
        });
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target === modalClose) {
            modal.classList.remove("show");
        }
    });
});