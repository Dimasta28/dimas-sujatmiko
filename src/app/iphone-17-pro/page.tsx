'use client';

import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import placeholderImages from '@/lib/placeholder-images.json';

export default function Iphone17ProPage() {
  const { iphone17pro } = placeholderImages;

  return (
    <div className="flex flex-col items-center">
      <Header />
      <main className="w-full">
        <section className="w-full h-screen relative text-white text-center flex flex-col items-center justify-center bg-black">
          <Image
            src="https://www.apple.com/v/iphone-17-pro/d/images/overview/highlights/highlights_design_endframe__flnga0hibmeu_large_2x.jpg"
            alt="iPhone 17 Pro"
            fill
            objectFit="cover"
            className="z-0 opacity-50"
            data-ai-hint={iphone17pro.hint}
          />
          <div className="relative z-10 p-4">
            <h1 className="text-5xl md:text-7xl font-bold">iPhone 17 Pro</h1>
            <h2 className="text-2xl md:text-4xl mt-4">The Future is Now.</h2>
            <p className="text-lg md:text-xl mt-6">Available starting from $1199.</p>
            <div className="mt-8 flex space-x-4 justify-center">
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-lg md:text-xl">
                Learn more <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
              <Link href="#" className="text-blue-500 hover:underline flex items-center text-lg md:text-xl">
                Buy <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
