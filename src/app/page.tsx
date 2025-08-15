import { Search, ShoppingBag, Bell, MessageCircle, Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <div className="container mx-auto max-w-md">
        <header className="flex justify-between items-center p-1">
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1 w-full mr-2">
            <Search className="text-gray-500" size={20} />
            <input type="text" placeholder="Search" className="bg-transparent ml-2 focus:outline-none w-full" />
          </div>
          <div className="flex items-center space-x-2">
            <ShoppingBag className="text-gray-600" />
            <div className="relative">
              <Bell className="text-gray-600" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
            <div className="relative">
              <MessageCircle className="text-gray-600" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
          </div>
        </header>
        
        <main className="p-0.5">
          <Carousel className="w-full">
            <CarouselContent>
              <CarouselItem>
                <div className="p-0.5">
                  <Card>
                    <CardContent className="relative flex aspect-[2/1] items-center justify-center p-0 overflow-hidden rounded-lg">
                      <Image
                        src="https://placehold.co/600x300.png"
                        alt="Wedding Checklist"
                        width={600}
                        height={300}
                        className="w-full h-full object-cover"
                        data-ai-hint="wedding planning"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-3">
                        <h2 className="text-white text-2xl font-bold">Your Wedding Checklist</h2>
                        <p className="text-white text-sm">Stay organized and on track for your big day.</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </main>
        
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t max-w-md mx-auto">
          <div className="flex justify-around py-1">
            <a href="#" className="flex flex-col items-center text-pink-500">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </a>
            <a href="#" className="flex flex-col items-center text-gray-500">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
