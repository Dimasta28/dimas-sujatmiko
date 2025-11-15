'use client';

import { useState } from 'react';
import { ChevronRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { iphone15pro, iphone15, watch, ipad, macbook, airpods, homepod } = placeholderImages;
  
  const navLinks = [
    { href: '#', label: 'Store' },
    { href: '#', label: 'Mac' },
    { href: '#', label: 'iPad' },
    { href: '#', label: 'iPhone' },
    { href: '#', label: 'Watch' },
    { href: '#', label: 'AirPods' },
    { href: '#', label: 'TV & Home' },
    { href: '#', label: 'Entertainment' },
    { href: '#', label: 'Accessories' },
    { href: '#', label: 'Support' },
  ];

  return (
    <main className="flex flex-col items-center">
      <header className="w-full bg-black/80 backdrop-blur-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 text-sm">
            <div className="flex-1 flex justify-start lg:hidden">
              <Link href="/" className="text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-apple w-4 h-4 fill-current"
                  viewBox="0 0 16 16"
                >
                  <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                </svg>
              </Link>
            </div>

            <Link href="/" className="text-white hidden lg:flex">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-apple w-4 h-4 fill-current" viewBox="0 0 16 16">
                 <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/>
              </svg>
            </Link>

            <div className="hidden lg:flex flex-1 items-center justify-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} className="text-gray-300 hover:text-white">{link.label}</Link>
              ))}
            </div>

            <div className="flex items-center justify-end flex-1 space-x-4 lg:space-x-6">
              <Link href="#" className="text-gray-300 hover:text-white hidden lg:inline-block"><Search className="w-4 h-4" /></Link>
              <Link href="#" className="text-gray-300 hover:text-white"><ShoppingBag className="w-4 h-4" /></Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white lg:hidden">
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        <div className={cn(
          "absolute top-full left-0 w-full bg-black transition-transform transform duration-300 ease-in-out lg:hidden",
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        )}>
          {isMenuOpen && (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col space-y-4">
               {navLinks.map((link) => (
                <Link key={link.label} href={link.href} className="text-gray-300 hover:text-white text-lg" onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>
      
      <section className="w-full h-[500px] md:h-[700px] relative text-white text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-black">
        <Image
          src={`https://picsum.photos/seed/${iphone15pro.seed}/${iphone15pro.width}/${iphone15pro.height}`}
          alt="iPhone 15 Pro"
          fill
          objectFit="cover"
          className="z-0"
          data-ai-hint={iphone15pro.hint}
        />
        <div className="relative z-10 p-4">
          <h1 className="text-3xl md:text-5xl font-bold">iPhone 15 Pro</h1>
          <h2 className="text-xl md:text-2xl mt-2">Titanium. So strong. So light. So Pro.</h2>
          <div className="mt-4 flex space-x-4 justify-center">
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Buy <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full h-[500px] md:h-[700px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-white">
        <Image
           src={`https://picsum.photos/seed/${iphone15.seed}/${iphone15.width}/${iphone15.height}`}
           alt="iPhone 15"
           fill
           objectFit="cover"
           className="z-0"
           data-ai-hint={iphone15.hint}
        />
        <div className="relative z-10 p-4">
          <h1 className="text-3xl md:text-5xl font-bold">iPhone 15</h1>
          <h2 className="text-xl md:text-2xl mt-2">New camera. New design. Newphoria.</h2>
          <div className="mt-4 flex space-x-4 justify-center">
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Buy <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full h-[500px] md:h-[700px] relative text-white text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-black">
        <Image
          src={`https://picsum.photos/seed/${watch.seed}/${watch.width}/${watch.height}`}
          alt="Apple Watch Series 9"
          fill
          objectFit="cover"
          className="z-0"
          data-ai-hint={watch.hint}
        />
        <div className="relative z-10 p-4">
          <h1 className="text-3xl md:text-5xl font-bold">
            <span className="inline-flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-apple mr-2" viewBox="0 0 16 16">
                <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
              </svg>
              WATCH
            </span>
          </h1>
          <p className="text-red-500 uppercase font-semibold text-sm tracking-wider mt-1">SERIES 9</p>
          <h2 className="text-xl md:text-2xl mt-2">Smarter. Brighter. Mightier.</h2>
          <div className="mt-4 flex space-x-4 justify-center">
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
            <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm md:text-base">
              Buy <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        <section className="w-full h-[450px] md:h-[550px] relative text-black text-center flex flex-col items-center justify-start pt-8 md:pt-12 bg-gray-50">
           <Image
              src={`https://picsum.photos/seed/${ipad.seed}/${ipad.width}/${ipad.height}`}
              alt="iPad"
              fill
              objectFit="cover"
              objectPosition="bottom"
              className="z-0"
              data-ai-hint={ipad.hint}
           />
           <div className="relative z-10 p-4">
              <h1 className="text-3xl md:text-4xl font-bold">iPad</h1>
              <h2 className="text-lg md:text-xl mt-1">Lovable. Drawable. Magical.</h2>
              <div className="mt-3 flex space-x-4 justify-center">
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                  Buy <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
           </div>
        </section>
        <section className="w-full h-[450px] md:h-[550px] relative text-white text-center flex flex-col items-center justify-start pt-8 md:pt-12 bg-black">
          <Image
            src={`https://picsum.photos/seed/${macbook.seed}/${macbook.width}/${macbook.height}`}
            alt="MacBook Pro"
            fill
            objectFit="cover"
            objectPosition="bottom"
            className="z-0"
            data-ai-hint={macbook.hint}
          />
          <div className="relative z-10 p-4">
            <h1 className="text-3xl md:text-4xl font-bold">MacBook Pro</h1>
            <h2 className="text-lg md:text-xl mt-1">Mind-blowing. Head-turning.</h2>
            <div className="mt-3 flex space-x-4 justify-center">
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Learn more <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
        <section className="w-full h-[450px] md:h-[550px] relative text-black text-center flex flex-col items-center justify-start pt-8 md:pt-12 bg-white">
          <Image
            src={`https://picsum.photos/seed/${airpods.seed}/${airpods.width}/${airpods.height}`}
            alt="AirPods Pro"
            fill
            objectFit="cover"
            objectPosition="bottom"
            className="z-0"
            data-ai-hint={airpods.hint}
          />
          <div className="relative z-10 p-4">
            <h1 className="text-3xl md:text-4xl font-bold">AirPods Pro</h1>
            <h2 className="text-lg md:text-xl mt-1">Adaptive Audio. Now playing.</h2>
            <div className="mt-3 flex space-x-4 justify-center">
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Learn more <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
        <section className="w-full h-[450px] md:h-[550px] relative text-white text-center flex flex-col items-center justify-start pt-8 md:pt-12 bg-black">
          <Image
            src={`https://picsum.photos/seed/${homepod.seed}/${homepod.width}/${homepod.height}`}
            alt="HomePod mini"
            fill
            objectFit="cover"
            objectPosition="center"
            className="z-0"
            data-ai-hint={homepod.hint}
          />
          <div className="relative z-10 p-4">
            <h1 className="text-3xl md:text-4xl font-bold">HomePod mini</h1>
            <h2 className="text-lg md:text-xl mt-1">Full of innovation.</h2>
            <div className="mt-3 flex space-x-4 justify-center">
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Learn more <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-sm">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
