import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main>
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
              <nav className="flex gap-x-14 text-[#454F5C] uppercase">
                <Link href="#">Our Work</Link>
                <Link href="#">Solutions</Link>
                <Link href="#">Company</Link>
              </nav>

              <Image src="/icons/burger.png" alt="Menu" width={27} height={13} className="cursor-pointer ml-[53px]" />

              <Link href="#" className="h-[100px] w-[203px] bg-[#99FF00] text-black flex items-center justify-center clip-skew-button text-sm hover:text-base ml-[37px] hover:bg-[#1CF9F3] transition-all duration-300">
                LET’S WORK
                <Image src="/icons/arrow-up-right.png" alt="Arrow" width={10} height={10} className="ml-2" />
              </Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[1400px]">test</section>
      </main>

      <footer className="py-[70px]">footer</footer>
    </>
  );
}
