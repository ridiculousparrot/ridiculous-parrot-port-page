class AudioManager {
    constructor() {
        this.icon = document.getElementById("play-icon");

        if (!this.icon) return;

        this.icon.className =
            "fa-solid fa-play transition-all duration-300 ease-out";
    }

    setIcon(newIcon) {
        if (!this.icon) return;

        this.icon.classList.add("opacity-0", "scale-75");

        setTimeout(() => {
            this.icon.className = `fa-solid ${newIcon} transition-all duration-300 ease-out opacity-0 scale-75`;

            requestAnimationFrame(() => {
                this.icon.classList.remove("opacity-0", "scale-75");
            });
        }, 120);
    }
}
