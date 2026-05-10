<audio id="bg-music" src="{{ asset('music/Shiawase_VIP.mp3') }}" loop></audio>

<div id="musicPlayer" class="music-player fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50
    flex items-center gap-3 sm:gap-4
    bg-black/30 backdrop-blur-md border border-white/10
    rounded-full px-3 sm:px-4 py-2 sm:py-3 shadow-2xl group">

    <a href="#" class="relative flex-shrink-0 disc-link" onclick="handleDiscClick(event)">
        <div id="disc" class="disc relative w-12 h-12 sm:w-14 sm:h-14
           transition-transform duration-500 ease-out group-hover:scale-110">
            <img src="{{ asset('images/Tidal Wave.jpg') }}" class="w-full h-full object-cover rounded-full border border-white/10">
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-3 h-3 rounded-full bg-black border border-white/20"></div>
        </div>
    </a>

    <div class="player-meta flex flex-col leading-tight min-w-0">
        <span class="track-title text-white text-xs sm:text-sm font-medium font-poppins truncate">Shiawase - VIP</span>
        <span class="track-artist text-zinc-400 text-[10px] sm:text-xs font-poppins">Dion Timmer</span>
    </div>

    <button class="player-btn ml-1 sm:ml-2 text-white text-lg sm:text-xl w-7 h-7 sm:w-8 sm:h-8 relative flex-shrink-0"
        onclick="audioManager.toggle()">
        <i id="play-icon"
            class="fa-solid fa-play absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out"></i>
    </button>

    <div class="absolute left-1/2 -translate-x-1/2 -top-10
      opacity-0 group-hover:opacity-100 transition-all duration-300
      text-xs text-white bg-black/70 px-2 py-1 rounded-md
      backdrop-blur-md whitespace-nowrap pointer-events-none">
        Shiawase - VIP • Sound in Spotify!
    </div>

</div>