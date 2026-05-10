<section class="absolute top-0 left-0 w-full h-full opacity-50 z-0"></section>

<div class="content relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6">
    <div class="card
        bg-black/35 backdrop-blur-md border border-white/10
        rounded-[2rem] shadow-sm p-6 sm:p-10
        max-w-3xl w-full text-white
        grid gap-9">

        <!-- Left: scrollable text -->
        <div id="textScroll" class="overflow-y-scroll pr-2">

            <div class="fade-in delay-1">
                <p class="text-xs font-poppins tracking-[0.18em] uppercase text-white/40 mb-4">
                    Full Stack Developer · Builder
                </p>
                <h1 class="hero-heading text-3xl italic font-bold font-poppins leading-tight mb-1">
                    From essence to execution —
                    <span class="italic font-light text-white/70">where logic becomes structure.</span>
                </h1>
            </div>

            <div class="divider fade-in delay-2 my-6"></div>

            <p class="text-sm font-poppins leading-relaxed text-zinc-300 mb-6 fade-in delay-2 md:text-justify text-left">
                I build <span class="text-white font-medium">complete products</span> — solid APIs and data layers on the
                back, immersive and performant interfaces on the front. No handoffs, no gaps. Just one person who owns the
                full stack and cares about every layer.
            </p>

            <div class="space-y-4 mb-7 fade-in delay-3">
                <div>
                    <div class="flex justify-between text-[11px] font-poppins text-white/50 mb-1">
                        <span>Front-End &amp; UI/UX</span><span>Back-End &amp; APIs</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-bar-fill" style="--w:92%"></div>
                    </div>
                </div>
                <div>
                    <div class="flex justify-between text-[11px] font-poppins text-white/50 mb-1">
                        <span>Systems &amp; Architecture</span><span>Creative Dev</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-bar-fill" style="--w:82%"></div>
                    </div>
                </div>
            </div>

            <div class="flex flex-wrap gap-2 mb-10 fade-in delay-4">
                <span class="tag">React / PHP</span>
                <span class="tag">Databases</span>
                <span class="tag">REST &amp; APIs</span>
                <span class="tag">Motion Design</span>
                <span class="tag">Compiler Theory</span>
                <span class="tag">Drums</span>
            </div>

            <h2 class="section-heading text-2xl italic font-bold font-poppins leading-tight mb-3">Academic Formation</h2>
            <p class="text-sm font-poppins leading-relaxed text-zinc-300 mb-10 fade-in delay-2 md:text-justify text-left">
                Systems Analysis and Development student at Fatec and Systems Development technician from Etec,
                focused on formal foundations of computing, problem decomposition, and software design principles.
                Currently oriented toward deeper studies in computer systems theory and graduate-level research in computing.
            </p>

            <x-projects />

            <x-tooling />

            <div class="fade-in delay-5 mb-6">
                <p class="text-xs font-poppins text-white/55 leading-relaxed">
                    Most projects start from curiosity — understanding how things work, how people perceive them, and how
                    technology can feel less mechanical and more <span class="text-white/55">human</span>.
                </p>
            </div>

        </div>

        <!-- Right: Constellation canvas -->
        <div class="constellation-panel relative pointer-events-none rounded-2xl z-100">
            <canvas id="constellation"></canvas>
        </div>

        <x-socials />

    </div>
</div>