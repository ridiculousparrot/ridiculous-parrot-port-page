document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    const background = document.getElementById("background");

    if (!main || !background) return;

    let current = 0;
    let target = 0;

    main.addEventListener("scroll", () => {
        target = main.scrollTop * 0.18;
    });

    function animate() {
        // suavização
        current += (target - current) * 0.08;

        background.style.transform = `
            translate3d(0, ${current}px, 0)
            scale(1.05)
        `;

        requestAnimationFrame(animate);
    }

    animate();
});
