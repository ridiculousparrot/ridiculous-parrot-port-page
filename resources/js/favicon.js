document.addEventListener("DOMContentLoaded", () => {
    const favicon = document.getElementById("favicon");

    if (!favicon) return;

    const frames = [">_", "> ", ">_", "> "];

    let current = 0;

    function updateFavicon(text) {
        const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">

            <rect width="64" height="64" rx="10" fill="#012456"/>

            <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="8"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                stroke-width="1"
            />

            <text
                x="50%"
                y="53%"
                text-anchor="middle"
                dominant-baseline="middle"
                font-size="34"
                font-weight="700"
                fill="white"
                font-family="Consolas, monospace"
                letter-spacing="-2">
                ${text}
            </text>

        </svg>
        `;

        favicon.href = "data:image/svg+xml," + encodeURIComponent(svg);
    }

    setInterval(() => {
        updateFavicon(frames[current]);

        current = (current + 1) % frames.length;
    }, 500);
});
