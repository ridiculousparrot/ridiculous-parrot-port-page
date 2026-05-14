document.addEventListener("DOMContentLoaded", function () {
    const cut = document.getElementById("sidebar-blue-cut");
    const line = document.getElementById("sidebar-white-line");

    if (!cut || !line) return;

    function rMe(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    function makeWave() {
        const points = [
            [45, 0],
            [70, 90],
            [35, 180],
            [75, 270],
            [40, 360],
            [78, 450],
            [42, 540],
            [74, 630],
            [38, 720],
            [70, 810],
            [45, 900],
        ].map(([x, y], i) => {
            if (i === 0 || i === 10) return [x, y];
            return [x + rMe(-8, 8), y + rMe(-14, 14)];
        });

        let d = `M ${points[0][0]} ${points[0][1]}`;

        for (let i = 1; i < points.length; i++) {
            const [x0, y0] = points[i - 1];
            const [x1, y1] = points[i];

            const midY = (y0 + y1) / 2;

            d += ` C ${x0} ${midY}, ${x1} ${midY}, ${x1} ${y1}`;
        }

        return d;
    }

    function render() {
        const wave = makeWave();

        cut.setAttribute(
            "d",
            `
            ${wave}
            H 130
            V 900
            H 45
            Z
            `,
        );

        line.setAttribute("d", wave);
    }

    render();

    setInterval(render, 900);
});
