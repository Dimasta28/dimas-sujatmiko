'use client';

import { ChevronRight, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { 
    gift,
    iphone17pro, 
    iphoneAir, 
    airpodsPro3, 
    ipadAir, 
    watchSeries11, 
    ipad, 
    tradeIn,
    appleCard
  } = placeholderImages;

  return (
    <div className="bg-white text-black">
      <Header />
      
      <main>
        <section className="w-full text-center py-12 md:py-16 bg-[#f5f5f7]">
          <div className="relative z-10 p-4 flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" className="mb-4">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: 'rgb(4,188,252)', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: 'rgb(252,123,4)', stopOpacity: 1}} />
                </linearGradient>
              </defs>
              <path fill="url(#grad1)" d="M17.435 13.212c-.012.381.112.754.316 1.096c.216.353.51.655.859.888c-.623.952-1.422 1.71-2.366 2.242c-.86.483-1.815.73-2.83.73c-.11 0-.22-.005-.328-.015c-.108-.01-.216-.025-.324-.045c-.95-.175-1.83-.58-2.61-1.19c-.78-.61-1.39-1.42-1.8-2.43c-1.05.02-2.12-.19-3.15-.65c.39-.7.63-1.46.69-2.27c.03-.4-.02-1.03-.09-1.9c-.04-.54-.08-1-.12-1.35c.13-.03.26-.06.4-.09c1.55-.32 2.92-.12 4.04.48c.5.26 1 .73 1.48 1.39c.56.76.92 1.35 1.05 1.74c.15-.02.3-.03.45-.03c.22 0 .43.02.62.06c.19.04.38.09.55.15c.03-.2.04-.4.04-.6c0-.2-.01-.4-.03-.6c-.28-1.02-.9-1.8-1.82-2.3c-.92-.5-2.07-.7-3.4-.55c-1.05.11-2.02.53-2.85 1.2c-.83.67-1.28 1.5-1.31 2.45c-.01.32.03.65.11.99c.08.34.21.68.39 1.01c-.8.64-1.28 1.4-1.42 2.25c-.14.85.05 1.7.56 2.5c.5.8 1.22 1.45 2.1 1.9c.88.45 1.8.63 2.7.5c.8-.12 1.5-.47 2.05-1.02c.55-.55.9-1.22 1.02-1.97c.5.35 1.05.6 1.65.7c.6.1 1.25-.03 1.85-.35c.9-.47 1.62-1.2 2.12-2.15c.1-.19.15-.38.15-.55c0-.13-.02-.26-.06-.39c-.04-.13-.1-.25-.18-.36c-.08-.11-.18-.21-.3-.29s-.25-.15-.4-.19m-3.26-10.43c.96-1.06 1.1-2.26.33-2.67c-.77-.41-1.95.08-2.91 1.14c-.96 1.06-1.1 2.26-.33 2.67c.77.41 1.95-.08 2.91-1.14" />
              <path fill="white" d="M12.5 7.5h-1v-2h-2v2h-1l-2 2h6zM13 10h-2v1h2zM11 10h-2v1h2z" />
            </svg>
            <h1 className="text-4xl md:text-5xl font-semibold">Give something special.</h1>
            <p className="text-lg md:text-xl mt-2 text-gray-700">Find what they've been wishing for all year.</p>
            <div className="mt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full">Shop</Button>
            </div>
          </div>
        </section>

        <section className="w-full h-[600px] md:h-[700px] relative text-white text-center flex flex-col items-center justify-start pt-16 md:pt-20 bg-black">
          <div className="relative z-10 p-4">
            <h2 className="text-4xl md:text-6xl font-semibold">iPhone 17 Pro</h2>
            <p className="text-xl md:text-2xl mt-2">AI out Pro.</p>
            <div className="mt-4 flex space-x-6 justify-center items-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-lg">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 w-full h-2/3">
            <Image
              src={`https://picsum.photos/seed/${iphone17pro.seed}/${iphone17pro.width}/${iphone17pro.height}`}
              alt="iPhone 17 Pro"
              fill
              objectFit="contain"
              objectPosition="bottom"
              className="z-0"
              data-ai-hint={iphone17pro.hint}
            />
          </div>
        </section>

        <section className="w-full h-[600px] md:h-[700px] relative text-black text-center flex flex-col items-center justify-start pt-16 md:pt-20 bg-[#f5f5f7]">
          <div className="relative z-10 p-4">
            <h2 className="text-4xl md:text-6xl font-semibold">iPhone Air</h2>
            <p className="text-xl md:text-2xl mt-2">The thinnest iPhone ever. With the power of pro instincts.</p>
            <div className="mt-4 flex space-x-6 justify-center items-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-lg">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 w-full h-2/3">
            <Image
              src={`https://picsum.photos/seed/${iphoneAir.seed}/${iphoneAir.width}/${iphoneAir.height}`}
              alt="iPhone Air"
              fill
              objectFit="contain"
              objectPosition="bottom"
              className="z-0"
              data-ai-hint={iphoneAir.hint}
            />
          </div>
        </section>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-white">
          <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-[#f5f5f7] rounded-3xl">
            <div className="relative z-10 p-4">
              <h3 className="text-3xl md:text-4xl font-semibold">AirPods Pro 3</h3>
              <p className="text-lg md:text-xl mt-1">3x more noise cancellation. And a new spatial audio experience.</p>
              <div className="mt-3 flex space-x-6 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                  Buy <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="absolute bottom-0 w-full h-2/3">
              <Image
                src={`https://picsum.photos/seed/${airpodsPro3.seed}/${airpodsPro3.width}/${airpodsPro3.height}`}
                alt="AirPods Pro 3"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={airpodsPro3.hint}
              />
            </div>
          </section>
          
          <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-[#edf7ff] rounded-3xl">
            <div className="relative z-10 p-4">
              <h3 className="text-3xl md:text-4xl font-semibold">iPad air</h3>
              <p className="text-lg md:text-xl mt-1">Color outside the lines.</p>
              <div className="mt-3 flex space-x-6 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                  Buy <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="absolute bottom-0 w-full h-2/3">
              <Image
                src={`https://picsum.photos/seed/${ipadAir.seed}/${ipadAir.width}/${ipadAir.height}`}
                alt="iPad Air"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={ipadAir.hint}
              />
            </div>
          </section>

          <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-[#f5f5f7] rounded-3xl">
             <div className="relative z-10 p-4">
                <h3 className="text-3xl md:text-4xl font-semibold inline-flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                  WATCH
                </h3>
                <p className="text-red-500 uppercase font-semibold text-xs tracking-wider">SERIES 11</p>
                <p className="text-lg md:text-xl mt-1">Next-level adventure awaits.</p>
                <div className="mt-3 flex space-x-6 justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
                  <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                    Buy <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
             </div>
             <div className="absolute bottom-0 w-full h-2/3">
              <Image
                src={`https://picsum.photos/seed/${watchSeries11.seed}/${watchSeries11.width}/${watchSeries11.height}`}
                alt="Apple Watch Series 11"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={watchSeries11.hint}
              />
             </div>
          </section>

          <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-white rounded-3xl border border-gray-200">
            <div className="relative z-10 p-4">
              <h3 className="text-3xl md:text-4xl font-semibold">iPad</h3>
              <p className="text-lg md:text-xl mt-1">Now with Apple Pencil Pro and Magic Keyboard for iPad.</p>
              <div className="mt-3 flex space-x-6 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                  Buy <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="absolute bottom-0 w-full h-2/3">
              <Image
                src={`https://picsum.photos/seed/${ipad.seed}/${ipad.width}/${ipad.height}`}
                alt="iPad"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={ipad.hint}
              />
            </div>
          </section>

           <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-[#f5f5f7] rounded-3xl">
            <div className="relative z-10 p-4">
              <h3 className="text-3xl md:text-4xl font-semibold inline-flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                Trade In
              </h3>
              <p className="text-lg md:text-xl mt-1">Get credit toward a new iPhone when you trade in an eligible smartphone.</p>
              <div className="mt-3">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">See what your device is worth</Button>
              </div>
            </div>
            <div className="absolute bottom-0 w-full h-1/2">
              <Image
                src={`https://picsum.photos/seed/${tradeIn.seed}/${tradeIn.width}/${tradeIn.height}`}
                alt="Trade In"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={tradeIn.hint}
              />
            </div>
          </section>

          <section className="w-full h-[500px] md:h-[600px] relative text-black text-center flex flex-col items-center justify-start pt-12 md:pt-16 bg-[#f5f5f7] rounded-3xl">
            <div className="relative z-10 p-4">
              <h3 className="text-3xl md:text-4xl font-semibold inline-flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                Card
              </h3>
              <p className="text-lg md:text-xl mt-1">Get up to 3% Daily Cash back with every purchase.</p>
              <div className="mt-3 flex space-x-6 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
                <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                  Apply now <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
             <div className="absolute bottom-0 w-full h-1/2">
              <Image
                src={`https://picsum.photos/seed/${appleCard.seed}/${appleCard.width}/${appleCard.height}`}
                alt="Apple Card"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={appleCard.hint}
              />
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
