window.handleDiscClick = function (e) {
    e.preventDefault();

    const player = document.getElementById("musicPlayer");

    if (!player) return;

    player.classList.toggle("expanded");

    clearTimeout(player._collapseTimer);

    if (player.classList.contains("expanded")) {
        player._collapseTimer = setTimeout(() => {
            player.classList.remove("expanded");
        }, 4000);
    }
};
