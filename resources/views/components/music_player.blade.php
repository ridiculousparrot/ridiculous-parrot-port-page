<audio id="bg-music" src="{{ asset('music/Shiawase_VIP.mp3') }}" loop></audio>

<div
    id="musicPlayer"
    class="
        music-player fixed z-50
        left-2 bottom-4 sm:left-0 sm:bottom-6
        flex items-center
        bg-black/30 backdrop-blur-xl
        border border-white/10
        rounded-2xl sm:rounded-l-none sm:rounded-r-2xl
        px-2 sm:px-3 py-2 sm:py-3
        shadow-[0_0_30px_rgba(0,0,0,.18)]
        group
    ">

    <div class="player-inner flex items-center gap-3 sm:gap-4">

        <a
            href="#"
            class="relative shrink-0 disc-link"
            onclick="handleDiscClick(event)">

            <div
                id="disc"
                class="
                    disc relative
                    w-10 h-10 sm:w-14 sm:h-14
                    transition-transform duration-500 ease-out
                    group-hover:scale-105
                ">

                <img
                    src="{{ asset('images/Tidal Wave.jpg') }}"
                    class="w-full h-full object-cover rounded-full border border-white/10">

                <div
                    class="
                        absolute top-1/2 left-1/2
                        -translate-x-1/2 -translate-y-1/2
                        w-2 h-2 sm:w-3 sm:h-3
                        rounded-full bg-black border border-white/20
                    ">
                </div>
            </div>
        </a>

        <div class="player-meta flex flex-col leading-tight min-w-0">
            <span class="track-title text-white text-[11px] sm:text-sm font-medium font-poppins truncate">
                Shiawase - VIP
            </span>

            <span class="track-artist text-zinc-400 text-[9px] sm:text-xs font-poppins truncate">
                Dion Timmer
            </span>
        </div>

        <button
            type="button"
            onclick="audioManager.toggle()"
            class="
        player-btn
        ml-auto
        w-9 h-9 sm:w-10 sm:h-10
        flex items-center justify-center
        rounded-full
        bg-white/5 hover:bg-white/10
        text-white/90 hover:text-white
        transition-all duration-300
        shrink-0
    ">

            <i
                id="play-icon"
                class="fa-solid fa-play text-sm sm:text-lg leading-none">
            </i>

        </button>
    </div>

    <div
        class="
            hidden sm:block
            absolute left-1/2 -translate-x-1/2 -top-10
            opacity-0 group-hover:opacity-100
            transition-all duration-300
            text-xs text-white bg-black/70
            px-2 py-1 rounded-md
            backdrop-blur-md whitespace-nowrap pointer-events-none
        ">
        Shiawase - VIP • Sound in Spotify!
    </div>
</div>
</div>