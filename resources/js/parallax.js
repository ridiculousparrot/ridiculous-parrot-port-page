document.addEventListener("DOMContentLoaded", () => {
    (function () {
        const canvas = document.getElementById("constellation");
        const sp = document.getElementById("textScroll");

        if (!canvas || !sp) {
            console.warn("Constellation: elementos não encontrados");
            return;
        }

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        function resize() {
            if (!canvas.parentElement) return;

            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }

        resize();
        window.addEventListener("resize", resize);

        const VIRT_H = 2.2;

        const starDefs = [
            { x: 0.12, y: 0.04 },
            { x: 0.72, y: 0.09 },
            { x: 0.42, y: 0.19 },
            { x: 0.18, y: 0.3 },
            { x: 0.82, y: 0.36 },
            { x: 0.52, y: 0.46 },
            { x: 0.22, y: 0.56 },
            { x: 0.68, y: 0.63 },
            { x: 0.35, y: 0.73 },
            { x: 0.87, y: 0.8 },
            { x: 0.1, y: 0.86 },
            { x: 0.58, y: 0.93 },
        ];

        const stars = starDefs.map((s) => ({
            bx: s.x,
            by: s.y,
            r: Math.random() * 3 + 6,
            ph: Math.random() * Math.PI * 2,
            ph2: Math.random() * Math.PI * 2,
            ph3: Math.random() * Math.PI * 2,
            driftAmp: 2 + Math.random() * 2.5,
        }));

        const conns = [
            [0, 2],
            [1, 3],
            [2, 4],
            [0, 5],
            [3, 7],
            [4, 6],
            [1, 8],
            [5, 10],
            [6, 9],
            [7, 11],
            [8, 9],
        ];

        let scrollProg = 0;
        let smooth = 0;

        sp.addEventListener("scroll", () => {
            const max = sp.scrollHeight - sp.clientHeight;
            scrollProg = max > 0 ? sp.scrollTop / max : 0;
        });

        function draw(t) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const tick = t * 0.001;

            smooth += (scrollProg - smooth) * 0.028;

            const maxShift = canvas.height * (VIRT_H - 1);
            const shift = smooth * maxShift;

            const getX = (s) =>
                s.bx * canvas.width +
                Math.cos(tick * 0.28 + s.ph3 * 1.4) * s.driftAmp;

            const getY = (s) =>
                s.by * (canvas.height * VIRT_H) -
                shift +
                Math.sin(tick * 0.38 + s.ph) * s.driftAmp;

            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, canvas.width, canvas.height);
            ctx.clip();

            conns.forEach(([i, j], idx) => {
                const threshold = idx / conns.length;

                const prog = Math.max(
                    0,
                    Math.min(1, (smooth - threshold) / (1 / conns.length)),
                );

                if (prog <= 0) return;

                const ax = getX(stars[i]);
                const ay = getY(stars[i]);
                const bx = getX(stars[j]);
                const by = getY(stars[j]);

                const tx = ax + (bx - ax) * prog;
                const ty = ay + (by - ay) * prog;

                const lineAlpha =
                    prog < 1
                        ? 0.2 * prog
                        : 0.2 * (0.8 + 0.2 * Math.sin(tick * 0.85 + idx * 1.3));

                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(tx, ty);
                ctx.strokeStyle = `rgba(255,255,255,${0.035 * prog})`;
                ctx.lineWidth = 3.5;
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(tx, ty);
                ctx.strokeStyle = `rgba(255,255,255,${lineAlpha})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
            });

            ctx.restore();

            stars.forEach((s) => {
                const sx = getX(s);
                const sy = getY(s);

                if (sy < -25 || sy > canvas.height + 25) return;

                const speed = 1.1 + (10 - s.r) * 0.22;

                const p =
                    0.91 +
                    0.06 * Math.sin(tick * speed + s.ph) +
                    0.03 * Math.sin(tick * (speed * 2.3) + s.ph2);

                const r = s.r * p;

                ctx.beginPath();
                ctx.arc(sx, sy, r * 3.2, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255,255,255,0.025)";
                ctx.fill();

                ctx.beginPath();
                ctx.arc(sx, sy, r * 1.7, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255,255,255,0.055)";
                ctx.fill();

                ctx.beginPath();
                ctx.arc(sx, sy, r, 0, Math.PI * 2);
                ctx.fillStyle = "rgb(255, 255, 250)";
                ctx.fill();
            });

            requestAnimationFrame(draw);
        }

        requestAnimationFrame(draw);
    })();
});
