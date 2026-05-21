gsap.to(".card", {
    opacity: 1,
    scale: 1,
    duration: 1,
    onComplete: () => {
        gsap.to(".card", {
            y: -20,
            duration: 0.5,
            yoyo: true,
            repeat: -1,
        });
    },
});