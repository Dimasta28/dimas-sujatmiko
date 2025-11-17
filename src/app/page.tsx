'use client';

import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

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
        <section className="w-full text-center py-12 md:py-16 bg-white">
          <div className="relative z-10 p-4 flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" className="bi bi-apple mb-4" viewBox="0 0 16 16">
              <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/>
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
              src="https://www.apple.com/v/iphone-17-pro/d/images/overview/highlights/highlights_design_endframe__flnga0hibmeu_large_2x.jpg"
              alt="iPhone 17 Pro"
              fill
              objectFit="contain"
              objectPosition="bottom"
              className="z-0"
              data-ai-hint={iphone17pro.hint}
            />
          </div>
        </section>

        <section className="w-full h-[600px] md:h-[700px] relative text-black text-center flex flex-col items-center justify-start pt-16 md:pt-20 bg-white">
          <div className="relative z-10 p-4">
            <h2 className="text-4xl md:text-6xl font-semibold">iPhone Air</h2>
            <p className="text-xl md:text-2xl mt-2 max-w-md mx-auto">The thinnest iPhone ever. With the power of pro instincts.</p>
            <div className="mt-4 flex space-x-6 justify-center items-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-lg">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 w-full h-2/3">
            <Image
              src="https://www.apple.com/v/iphone-air/d/images/overview/welcome/hero_endframe__e89wrlp1kjee_xlarge_2x.jpg"
              alt="iPhone Air"
              fill
              objectFit="contain"
              objectPosition="bottom"
              className="z-0 rotate-90 md:rotate-0"
              data-ai-hint={iphoneAir.hint}
            />
          </div>
        </section>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-white">
          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full">
              <CardTitle className="text-3xl md:text-4xl font-semibold text-center">AirPods Pro 3</CardTitle>
              <CardDescription className="text-lg md:text-xl mt-1 text-gray-600 text-center">The world's best in-ear Active Noise Cancellation.</CardDescription>
            </CardHeader>
            <CardFooter className="p-6 flex-col sm:flex-row sm:space-x-6 space-y-3 sm:space-y-0 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardFooter>
            <div className="relative w-full flex-grow">
              <Image
                src="https://www.apple.com/v/airpods-pro/r/images/overview/welcome/hero__b0eal3mn03ua_small_2x.jpg"
                alt="AirPods Pro 3"
                fill
                objectFit="contain"
                objectPosition="bottom"
                className="z-0"
                data-ai-hint={airpodsPro3.hint}
              />
            </div>
          </Card>
          
          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full text-center">
              <CardTitle className="text-3xl md:text-4xl font-semibold">iPad air</CardTitle>
              <CardDescription className="text-lg md:text-xl mt-1">Color outside the lines.</CardDescription>
            </CardHeader>
            <CardFooter className="p-6 flex-col sm:flex-row sm:space-x-6 space-y-3 sm:space-y-0 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardFooter>
            <div className="relative w-full flex-grow">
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
          </Card>

          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full text-center">
                <CardTitle className="text-3xl md:text-4xl font-semibold inline-flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                  WATCH
                </CardTitle>
                <CardDescription className="text-red-500 uppercase font-semibold text-xs tracking-wider">SERIES 11</CardDescription>
                <p className="text-lg md:text-xl mt-1 text-black">Next-level adventure awaits.</p>
            </CardHeader>
            <CardFooter className="p-6 flex-col sm:flex-row sm:space-x-6 space-y-3 sm:space-y-0 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardFooter>
             <div className="relative w-full flex-grow">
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
          </Card>

          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full text-center">
              <CardTitle className="text-3xl md:text-4xl font-semibold">iPad</CardTitle>
              <CardDescription className="text-lg md:text-xl mt-1">Now with Apple Pencil Pro and Magic Keyboard for iPad.</CardDescription>
            </CardHeader>
            <CardFooter className="p-6 flex-col sm:flex-row sm:space-x-6 space-y-3 sm:space-y-0 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                Buy <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardFooter>
            <div className="relative w-full flex-grow">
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
          </Card>

          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full text-center">
              <CardTitle className="text-3xl md:text-4xl font-semibold inline-flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                Trade In
              </CardTitle>
              <CardDescription className="text-lg md:text-xl mt-1">Get credit toward a new iPhone when you trade in an eligible smartphone.</CardDescription>
            </CardHeader>
            <CardFooter className="p-6 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">See what your device is worth</Button>
            </CardFooter>
            <div className="relative w-full flex-grow">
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
          </Card>

          <Card className="w-full h-[500px] md:h-[600px] text-black flex flex-col bg-[#f5f5f7] rounded-3xl border-none overflow-hidden">
            <CardHeader className="p-6 pt-12 md:pt-16 z-10 w-full text-center">
              <CardTitle className="text-3xl md:text-4xl font-semibold inline-flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-apple mr-1" viewBox="0 0 16 16"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.il16-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/></svg>
                Card
              </CardTitle>
              <CardDescription className="text-lg md:text-xl mt-1">Get up to 3% Daily Cash back with every purchase.</CardDescription>
            </CardHeader>
            <CardFooter className="p-6 flex-col sm:flex-row sm:space-x-6 space-y-3 sm:space-y-0 justify-center z-10">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5">Learn more</Button>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-base">
                Apply now <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardFooter>
             <div className="relative w-full flex-grow">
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
          </Card>

        </div>
      </main>
    </div>
  );
}
