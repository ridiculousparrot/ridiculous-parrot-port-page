document.addEventListener("DOMContentLoaded", () => {
    class AudioManager {
        constructor() {
            this.audio = document.getElementById("bg-music");
            this.icon = document.getElementById("play-icon");
            this.disc = document.getElementById("disc");

            if (!this.audio || !this.icon || !this.disc) {
                console.warn("AudioManager: elementos não encontrados");
                return;
            }

            this.audio.loop = true;
            this.audio.volume = 0.05;

            this.isPlaying = false;

            this.rotation = 0;
            this.lastTime = null;

            this._animate = this._animate.bind(this);

            // tenta autoplay
            this.tryAutoplay();
        }

        async tryAutoplay() {
            try {
                await this.audio.play();

                this.isPlaying = true;
                this.setIcon("fa-pause");

                this.lastTime = null;
                requestAnimationFrame(this._animate);
            } catch (err) {
                console.log("Autoplay bloqueado pelo navegador");

                this.isPlaying = false;
                this.setIcon("fa-play");

                // efeito visual para indicar que precisa clicar
                this.disc.classList.add("animate-pulse");
            }
        }

        _animate(time) {
            if (!this.isPlaying) return;

            if (!this.lastTime) this.lastTime = time;

            const delta = time - this.lastTime;
            this.lastTime = time;

            this.rotation += delta * 0.05;

            this.disc.style.transform = `rotate(${this.rotation}deg)`;

            requestAnimationFrame(this._animate);
        }

        async play() {
            try {
                await this.audio.play();

                this.isPlaying = true;
                this.setIcon("fa-pause");

                this.disc.classList.remove("animate-pulse");

                this.lastTime = null;
                requestAnimationFrame(this._animate);
            } catch (err) {
                console.log("Play bloqueado:", err);
            }
        }

        pause() {
            this.audio.pause();
            this.isPlaying = false;

            this.setIcon("fa-play");
        }

        toggle() {
            this.isPlaying ? this.pause() : this.play();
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

    window.audioManager = new AudioManager();
});
