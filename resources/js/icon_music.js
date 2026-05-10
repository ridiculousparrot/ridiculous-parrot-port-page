class AudioManager {
    constructor() {
        this.icon = document.getElementById("play-icon");
    }

    setIcon(newIcon) {
        this.icon.classList.add("opacity-0", "scale-75");

        setTimeout(() => {
            this.icon.classList.remove("fa-play", "fa-pause");
            this.icon.classList.add(newIcon);

            requestAnimationFrame(() => {
                this.icon.classList.remove("opacity-0", "scale-75");
            });
        }, 120);
    }
}
