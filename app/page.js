import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const partners = [
    { name: "Logitech", src: "/icons/partners/logitech.png", width: 133, height: 34 },
    { name: "UGC Events", src: "/icons/partners/ugc-events.png", width: 96, height: 38 },
    { name: "Opti Games", src: "/icons/partners/opti-games.png", width: 163, height: 32 },
    { name: "G2 Game", src: "/icons/partners/g2-game.png", width: 107, height: 34 },
    { name: "EliteGaming Live", src: "/icons/partners/elitegaming.png", width: 158, height: 16 },
    { name: "Betswap", src: "/icons/partners/betswap.png", width: 151, height: 39 },
    { name: "Moonsama", src: "/icons/partners/moonsama.png", width: 158, height: 16 },
    { name: "X5 Games", src: "/icons/partners/x5games.png", width: 107, height: 39 },
    { name: "Tastypill", src: "/icons/partners/tastypill.png", width: 147, height: 36 },
    { name: "Fragster League", src: "/icons/partners/fragster.png", width: 161, height: 41 },
    { name: "Creatorbyte", src: "/icons/partners/creatorbyte.png", width: 157, height: 33 },
    { name: "Kai Zen", src: "/icons/partners/kaizen.png", width: 145, height: 22 },
  ];

  return (
    <>
      <div className="main-container">
        <header className="pl-[50px] mb-[111px]">
          <div className="max-h-[100px] flex justify-between font-chakra font-bold text-base">
            <Link href="#" className="flex items-end gap-x-[13px]">
              <Image src="/icons/left-bar.png" alt="Left bar" width={7} height={76} />

              <div>
                <Image src="/icons/ragebite-logo.png" alt="Ragebite Logo" width={200} height={19} className="mb-3" />
                <Image src="/icons/info-logo.png" alt="Info Logo" width={175} height={41} />
              </div>
            </Link>

            <div className="flex items-center">
              <nav className="flex gap-x-14 text-[#454F5C] uppercase leading-[100%]">
                <Link href="#">Our Work</Link>
                <Link href="#">Solutions</Link>
                <Link href="#">Company</Link>
              </nav>

              <Image src="/icons/burger.png" alt="Menu" width={27} height={13} className="cursor-pointer ml-[53px]" />

              <Link href="#" className="h-[100px] w-[203px] bg-[#99FF00] text-black flex items-center justify-center text-sm hover:text-base ml-[37px] leading-[100%] tracking-[14%] hover:bg-[#1CF9F3] transition-all duration-300 [clip-path:polygon(0%_0%,100%_0%,100%_50%,100%_100%,10%_100%,0%_80%)]">
                LET’S WORK
                <Image src="/icons/arrow-up-right-black.png" alt="Arrow" width={10} height={10} className="ml-2" />
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1448px] px-6">
          <section className="border-b-2 border-[#39404A82]">
            <div className="">
              <h1 className="font-orbitron text-[clamp(36px,3.6vw,52px)] font-black uppercase mb-[18px] text-[#E4FAFB] leading-[104%] tracking-[-4%] max-w-[1200px]">Digital product development company fuelled by gaming DNA</h1>

              <Image src="/images/hero-banner.jpg" alt="Esports platform dashboard designed by Ragebite" width={1628} height={465} className="w-full aspect-[7/2] object-cover rounded-[20px] mb-[47px] [clip-path:polygon(97.64%_0%,100%_8.25%,100%_100%,0%_100%,0%_0%)]" priority />

              <p className="font-chakra text-[22px] italic text-[#7A8390] font-bold leading-[129%] uppercase mb-[47px] max-w-[1050px]">We build next-generation DIGITAL PRODUCTS with bold design and modern technology shaped by deep domain expertise and crafted for the PEOPLE of tomorrow</p>

              <div className="flex justify-between items-end mb-[54px]">
                <div className="flex gap-x-[26px] font-chakra font-bold leading-[100%] tracking-[14%] text-[12px] mb-1">
                  <Link href="#" className="button-mask green bg-[#99FF00] text-black py-[15px] px-2.5 transition-all duration-300 hover:text-[14px] mx-4">
                    WORK WITH US
                  </Link>
                  <Link href="#" className="button-mask black border-[#E4FAFB] text-[#E4FAFB] py-[15px] px-2.5 transition-all duration-300 hover:text-[14px] mx-4">
                    WHAT WE DO
                  </Link>
                </div>

                <Link href="#sparkadia" className="cursor-pointer flex items-center">
                  <div className="font-chakra font-bold text-[#454F5C] leading-[100%] tracking-[14%]">SCROLL DOWN</div>
                  <Image src="/icons/scroll-down.png" alt="Scroll down" width={15} height={20} className="ml-2" />
                </Link>
              </div>
            </div>
          </section>

          <div className="py-[53px]">
            <ul className="grid grid-cols-[repeat(6,auto)] justify-between items-center gap-y-16">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Image src={partner.src} alt={partner.name} width={partner.width} height={partner.height} priority />
                </li>
              ))}
            </ul>
          </div>

          <section id="sparkadia" className="pt-[62px] pb-[104px] border-b-2 border-[#39404A82]">
            <h2 className="font-orbitron text-[clamp(26px,2.5vw,36px)] leading-[135%] tracking-[-1%] text-white font-normal mb-[37px]">Sparkadia | Web3-powered Gaming & Community Platform</h2>

            <div className="grid grid-cols-[minmax(0,870fr)_minmax(0,511fr)] gap-x-[19px]">
              <Link href="#" className="relative">
                <Image src="/images/sparkadia-bg.png" alt="Sparkadia Case" width={870} height={490} className="w-full h-full object-cover object-left rounded-tl-[10px] rounded-bl-[10px]" priority />
                <p className="absolute bottom-5 left-[34px] text-white font-orbitron font-normal text-[22px] leading-[135%] tracking-[-1%]">Read full case study</p>
              </Link>

              <article className="rounded-br-[10px] pt-[clamp(24px,3.8vw,55px)] pb-[clamp(24px,3.5vw,50px)] pl-[18px] pr-[32px] bg-cover bg-center [clip-path:polygon(93.54%_0%,100%_6.73%,100%_100%,0%_100%,0%_0%)] bg-[url(/images/co-founder-bg.png)]">
                <Image src="/icons/partners/opti-games-white.png" alt="OptiGames Logo" width={162} height={32} className="mb-[25px]" />

                <p className="font-chakra italic font-semibold text-[clamp(14px,1.4vw,20px)] leading-[160%] tracking-[-2%] text-[#E4FAFB] pl-3.5 mb-[clamp(24px,4.3vw,62px)]">“We were OPTImistic that Ragebite would be an actual partner, not just a vendor after our first meeting with them and we were 100% right. They feel like they are part of our team and are not only great partners, but also great friends. Highly recommend working with their team!”</p>

                <div className="flex items-center justify-between gap-x-3">
                  <Image src="/icons/co-founders/chandler-thomlison.png" alt="Chandler Thomlison" width={74} height={74} className="rounded-full shrink-0" />

                  <div>
                    <p className="font-orbitron font-medium text-[clamp(15px,1.4vw,20px)] leading-[146%] tracking-[-7%] text-[#E4FAFB] mb-3">Chandler Thomlison</p>
                    <p className="font-orbitron font-medium text-[clamp(12px,1.12vw,16px)] leading-[150%] tracking-[-7%] text-[#9AA8BB]">Co-founder & CEO - Ambitious Games Inc.</p>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="pt-[46px] pb-[63px]">
            <h2 className="font-orbitron text-[clamp(26px,2.5vw,36px)] leading-[135%] tracking-[-1%] text-white font-normal mb-[37px]">SaaS Platform Built for Agencies, Brands & Influencers</h2>

            <div className="grid grid-cols-[minmax(0,511fr)_minmax(0,870fr)] gap-x-[19px] mb-[67px]">
              <article className="rounded-tl-[10px] rounded-bl-[10px] pt-[clamp(24px,3.8vw,54px)] pb-[clamp(24px,3.5vw,50px)] px-6 bg-cover bg-center bg-[url(/images/co-founder-bg.png)]">
                <Image src="/icons/partners/creatorbyte-white.png" alt="Creatorbyte Logo" width={190} height={40} className="mb-[18px]" />

                <p className="font-chakra italic font-semibold text-[clamp(14px,1.4vw,20px)] leading-[160%] tracking-[-2%] text-[#E4FAFB] mb-[30px]">Ragebite successfully developed the app and fixed bugs quickly. Their resources were competent and responsive, managing the project well. The team was highly communicative and asked many questions to clarify requirements. Their members produced and delivered exceptionally readable and clean code.</p>

                <div className="flex items-center gap-x-[15px]">
                  <Image src="/icons/co-founders/lorenzo-andre.png" alt="Lorenzo Andre" width={74} height={74} className="rounded-full shrink-0" />

                  <div>
                    <p className="font-orbitron font-medium text-[clamp(15px,1.4vw,20px)] leading-[146%] tracking-[-7%] text-[#E4FAFB] mb-3">Lorenzo Andre</p>
                    <p className="font-orbitron font-medium text-[clamp(12px,1.12vw,16px)] leading-[150%] tracking-[-7%] text-[#9AA8BB]">Co-founder & CEO - Kaizen Inc.</p>
                  </div>
                </div>
              </article>

              <Image src="/images/saas-platform-bg.png" alt="SaaS Platform Case" width={870} height={490} className="w-full h-full object-cover rounded-br-[10px] [clip-path:polygon(96.21%_0%,100%_6.73%,100%_100%,0%_100%,0%_0%)]" priority />
            </div>

            <div className="flex gap-x-[10px] items-start justify-end">
              <Image src="/icons/3-lines.png" alt="" width={65} height={43} className="mt-[5px]" />

              <div className="flex flex-col">
                <p className="font-chakra italic font-bold text-lg leading-[151%] text-[#B4C8D2] mb-5 max-w-[470px] uppercase">Dive into more stories to see how we turn ideas into powerful digital products.</p>
                <Link href="#" className="font-chakra font-bold text-xs text-[#99FF00] flex items-center justify-start leading-[100%] tracking-[14%] transition-all duration-300">
                  SEE ALL STUDIES
                  <Image src="/icons/arrow-up-right-green.png" alt="Arrow" width={10} height={10} className="ml-2" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="py-[70px]">
        <Image src="/images/footer-green-line.png" alt="" width={1728} height={115} className="w-full max-h-[115px]" priority />
      </footer>
    </>
  );
}
