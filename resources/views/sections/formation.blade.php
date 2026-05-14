<section
    id="formation"
    class="
        content
        relative z-10
        w-full

        flex justify-center

        px-6 sm:px-10 lg:px-16 xl:px-24
        py-12 sm:py-20 lg:py-10
    ">

    <div
        class="
            w-full
            max-w-[1600px]

            px-4 sm:px-8 lg:px-14
            mx-auto
        ">

        <!-- LABEL -->
        <p
            class="
                text-xs
                font-poppins
                tracking-[0.22em]
                uppercase

                text-white/40

                mb-5

                fade-in delay-1
            ">
            Academic Background
        </p>

        <!-- TITLE -->
        <h2
            class="
                text-white

                text-3xl
                sm:text-4xl
                lg:text-5xl

                italic
                font-bold
                font-poppins

                leading-[1]

                tracking-[-0.03em]

                mb-8

                fade-in delay-2
            ">
            Academic Formation
        </h2>

        <!-- DESCRIPTION -->
        <p
            class="
                text-base
                sm:text-lg
                lg:text-xl

                leading-relaxed

                text-white/70

                font-poppins

                max-w-6xl

                md:text-justify
                text-left

                fade-in delay-3
            ">
            Systems Analysis and Development student at Fatec and Systems Development technician from Etec,
            focused on formal foundations of computing, problem decomposition, and software design principles.
            Currently oriented toward deeper studies in computer systems theory and graduate-level research in computing.
        </p>

        <div class="
    w-full
    max-w-[340px]
    mt-10
    mr-auto
    rounded-[2rem]
    bg-black/20
    backdrop-blur-xl
    border border-white/10
    shadow-[0_0_40px_rgba(0,0,0,.22)]
    overflow-hidden
    flex flex-col
">
            {{-- Logo header --}}
            <div class="w-full  flex items-center justify-center py-8 px-6">
                <img
                    src="{{ asset('images/fatec.png') }}"
                    alt="Fatec"
                    class="w-[60%] h-auto object-contain
                    translate-y-4">
            </div>
            <div class="w-full flex justify-center py-1">
                <div class="w-1/2 h-px bg-white/[0.07]"></div>
            </div>

            {{-- Info --}}
            <div class="flex flex-col gap-4 px-7 py-6">
                <div class="flex flex-col gap-0.5">
                    <p class="text-[10px] font-poppins tracking-[0.16em] uppercase text-white/30">Actual Formation</p>
                    <p class="text-white/80 font-poppins text-sm leading-snug">Análise e Desenvolvimento de Sistemas</p>
                </div>

                <div class="flex items-center justify-between">
                    <div class="flex flex-col gap-0.5">
                        <p class="text-[10px] font-poppins tracking-[0.16em] uppercase text-white/30">Period</p>
                        <p class="text-white/80 font-poppins text-sm">2026 — 2027</p>
                    </div>
                </div>
            </div>
        </div>


    </div>
</section>