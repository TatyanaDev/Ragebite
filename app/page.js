import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const partners = [
    { name: "Logitech", src: "/icons/partners/logitech.png" },
    { name: "UGC Events", src: "/icons/partners/ugc-events.png" },
    { name: "Opti Games", src: "/icons/partners/opti-games.png" },
    { name: "G2 Game", src: "/icons/partners/g2-game.png" },
    { name: "EliteGaming Live", src: "/icons/partners/elitegaming.png" },
    { name: "Betswap", src: "/icons/partners/betswap.png" },
    { name: "Moonsama", src: "/icons/partners/moonsama.png" },
    { name: "X5 Games", src: "/icons/partners/x5games.png" },
    { name: "Tastypill", src: "/icons/partners/tastypill.png" },
    { name: "Fragster League", src: "/icons/partners/fragster.png" },
    { name: "Creatorbyte", src: "/icons/partners/creatorbyte.png" },
    { name: "Kai Zen", src: "/icons/partners/kaizen.png" },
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

              <Link href="#" className="h-[100px] w-[203px] bg-[#99FF00] text-black flex items-center justify-center clip-skew-button text-sm hover:text-base ml-[37px] leading-[100%] tracking-[14%] hover:bg-[#1CF9F3] transition-all duration-300">
                LET’S WORK
                <Image src="/icons/arrow-up-right.png" alt="Arrow" width={10} height={10} className="ml-2" />
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px]">
          <section className="border-b-2 border-[#39404A82]">
            <div className="">
              <h1 className="font-orbitron text-[52px] font-black uppercase mb-[18px] text-[#E4FAFB] leading-[104%] tracking-[-4%] max-w-[1200px]">Digital product development company fuelled by gaming DNA</h1>

              <div className="bg-[#99FF00] rounded-[20px] min-h-[400px] mb-[47px]" />

              <p className="font-chakra text-[22px] italic text-[#7A8390] font-bold leading-[129%] uppercase mb-[47px] max-w-[1050px]">We build next-generation DIGITAL PRODUCTS with bold design and modern technology shaped by deep domain expertise and crafted for the PEOPLE of tomorow</p>

              <div className="flex justify-between items-end mb-[54px]">
                <div className="flex gap-x-[26px] font-chakra font-bold leading-[100%] tracking-[14%] text-[12px] mb-1">
                  <Link href="#" className="bg-[#99FF00] text-black py-[15px] px-12 min-w-[202px] text-center hover:bg-[#1CF9F3] transition-all duration-300 hover:text-[14px] flex items-center justify-center">
                    WORK WITH US
                  </Link>
                  <Link href="#" className="border-2 border-[#E4FAFB] text-[#E4FAFB] py-[15px] px-12 min-w-[202px] text-center hover:bg-[#1CF9F3] hover:border-[#1CF9F3] transition-all duration-300 hover:text-[14px] hover:text-black flex items-center justify-center">
                    WHAT WE DO
                  </Link>
                </div>

                <Link href="#" className="cursor-pointer flex items-center">
                  <div className="font-chakra font-bold text-[#454F5C] leading-[100%] tracking-[14%]">SCROLL DOWN</div>
                  <Image src="/icons/scroll-down.png" alt="Menu" width={15} height={20} className="ml-2" />
                </Link>
              </div>
            </div>
          </section>

          <section className="py-[53px]">
            <ul className="flex flex-wrap justify-between items-center gap-y-16 gap-x-[90px]">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Image src={partner.src} alt={partner.name} width={163} height={41} className="h-auto w-auto object-contain" priority />
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      <footer className="py-[70px]">footer</footer>
    </>
  );
}
