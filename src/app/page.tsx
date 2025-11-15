import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <header className="w-full bg-black/80 backdrop-blur-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/" className="text-white">
                <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current"><path d="M9.06,2.26a2.6,2.6,0,0,0-2.34-1.1,2.7,2.7,0,0,0-2.5,1.54,6,6,0,0,1,2.83,0A3.13,3.13,0,0,1,9.06,2.26ZM7.7,1.15A3.8,3.8,0,0,1,9.91.2a4,4,0,0,1,3.46,2,4.42,4.42,0,0,1-1.39,3.58,3.31,3.31,0,0,1-2.4,1.15A2.58,2.58,0,0,1,7.7,1.15Zm-.35,6.34A3.49,3.49,0,0,1,9.61,6a3.53,3.53,0,0,1,2.26-1,3.75,3.75,0,0,0-2.48-1,3.8,3.8,0,0,0-3.3,1.8A5.62,5.62,0,0,0,7.35,7.49Zm6.37,5.13a4.51,4.51,0,0,1-3.6,1.94,3.59,3.59,0,0,1-2.73-1.42A7.1,7.1,0,0,1,6.86,15a4.2,4.2,0,0,1-2.65-1.12,3.54,3.54,0,0,1-1.32-2.67c0-2.3,1.59-3.52,4-3.52s3.3,1.3,3.3,1.3a3.73,3.73,0,0,1-2.12,3.37A3.16,3.16,0,0,0,10.46,14a4.34,4.34,0,0,0,3.26-1.52Z"/></svg>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">Store</Link>
              <Link href="#" className="text-gray-300 hover:text-white">Mac</Link>
              <Link href="#" className="text-gray-300 hover:text-white">iPad</Link>
              <Link href="#" className="text-gray-300 hover:text-white">iPhone</Link>
              <Link href="#" className="text-gray-300 hover:text-white">Watch</Link>
              <Link href="#" className="text-gray-300 hover:text-white">AirPods</Link>
              <Link href="#" className="text-gray-300 hover:text-white">TV & Home</Link>
              <Link href="#" className="text-gray-300 hover:text-white">Entertainment</Link>
              <Link href="#" className="text-gray-300 hover:text-white">Accessories</Link>
              <Link href="#" className="text-gray-300 hover:text-white">Support</Link>
            </div>
          </div>
        </nav>
      </header>
      
      <section className="w-full h-[700px] relative text-white text-center flex flex-col items-center justify-start pt-16">
        <Image
          src="https://picsum.photos/seed/iphone15pro/1800/700"
          alt="iPhone 15 Pro"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="smartphone titanium"
        />
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">iPhone 15 Pro</h1>
          <h2 className="text-2xl mt-2">Titanium. So strong. So light. So Pro.</h2>
          <div className="mt-4 flex space-x-4 justify-center">
            <Link href="#" className="text-blue-500 hover:underline flex items-center">
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
            <Link href="#" className="text-blue-500 hover:underline flex items-center">
              Buy <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
