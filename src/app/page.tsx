
'use client';
import { Search, ShoppingBag, Bell, MessageCircle, Home as HomeIcon, Users, Store, Heart, User, Building, ListChecks, Award, Sparkles, Utensils, Camera, Flower2, Gift, Mail, Globe } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="bg-white text-gray-800 font-sans w-full">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center p-2 shadow-sm sticky top-0 bg-white z-10 md:px-4">
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1.5 w-full mr-2">
            <Search className="text-gray-500" size={20} />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent ml-2 focus:outline-none w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <ShoppingBag className="text-gray-600 cursor-pointer" onClick={() => console.log('Shopping bag clicked')} />
            <div className="relative">
              <Bell className="text-gray-600 cursor-pointer" onClick={() => console.log('Notifications clicked')} />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
            <div className="relative">
              <MessageCircle className="text-gray-600 cursor-pointer" onClick={() => console.log('Messages clicked')} />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </div>
          </div>
        </header>
        
        <main className="p-4 space-y-6">
          <Carousel className="w-full">
            <CarouselContent>
              <CarouselItem>
                <div className="px-0.5">
                  <Card>
                    <CardContent className="relative flex aspect-[2/1] items-center justify-center p-0 overflow-hidden rounded-sm">
                      <Image
                        src="https://placehold.co/600x300.png"
                        alt="Wedding Checklist"
                        width={1200}
                        height={600}
                        className="w-full h-full object-cover"
                        data-ai-hint="wedding planning"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-3 md:p-6">
                         <h3 className="text-white font-bold text-lg md:text-2xl">Your Wedding Checklist</h3>
                         <p className="text-white text-sm md:text-base">Stay organized and on track</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="px-0.5">
                  <Card>
                    <CardContent className="relative flex aspect-[2/1] items-center justify-center p-0 overflow-hidden rounded-sm">
                      <Image
                        src="https://placehold.co/600x300.png"
                        alt="Digital Invitation"
                        width={1200}
                        height={600}
                        className="w-full h-full object-cover"
                        data-ai-hint="wedding invitation"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-3 md:p-6">
                         <h3 className="text-white font-bold text-lg md:text-2xl">Digital Invitation</h3>
                         <p className="text-white text-sm md:text-base">Create and share beautiful invitations</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="px-0.5">
                  <Card>
                    <CardContent className="relative flex aspect-[2/1] items-center justify-center p-0 overflow-hidden rounded-sm">
                      <Image
                        src="https://placehold.co/600x300.png"
                        alt="Wedding Inspiration"
                        width={1200}
                        height={600}
                        className="w-full h-full object-cover"
                        data-ai-hint="wedding decoration"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-3 md:p-6">
                        <h3 className="text-white font-bold text-lg md:text-2xl">Wedding Inspiration</h3>
                        <p className="text-white text-sm md:text-base">Discover ideas for your big day</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2 text-center md:flex md:justify-around">
              <div className="flex flex-col items-center cursor-pointer" onClick={() => console.log('Weddingsite clicked')}>
                <div className="bg-pink-100 rounded-full p-3">
                  <Globe size={24} className="text-pink-500" />
                </div>
                <span className="text-xs mt-1">Weddingsite</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer" onClick={() => console.log('Checklist clicked')}>
                <div className="bg-pink-100 rounded-full p-3">
                  <ListChecks size={24} className="text-pink-500" />
                </div>
                <span className="text-xs mt-1">Checklist</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer" onClick={() => console.log('Points clicked')}>
                <div className="bg-pink-100 rounded-full p-3">
                  <Award size={24} className="text-pink-500" />
                </div>
                <span className="text-xs mt-1">Points</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer" onClick={() => console.log('Detail clicked')}>
                <div className="bg-pink-100 rounded-full p-3">
                  <Sparkles size={24} className="text-pink-500" />
                </div>
                <span className="text-xs mt-1">Detail</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="font-bold text-lg">Find Vendors</h2>
                <Link href="/vendors">
                  <Button variant="link" className="text-pink-500">See all</Button>
                </Link>
            </div>
            <div className="grid grid-cols-4 gap-4 text-center md:grid-cols-8">
                {[
                    { icon: <Building size={24} className="text-gray-700" />, name: 'Venue' },
                    { icon: <Camera size={24} className="text-gray-700" />, name: 'Photo' },
                    { icon: <Flower2 size={24} className="text-gray-700" />, name: 'Decor' },
                    { icon: <Utensils size={24} className="text-gray-700" />, name: 'Catering' },
                    { icon: <ListChecks size={24} className="text-gray-700" />, name: 'Planner' },
                    { icon: <Gift size={24} className="text-gray-700" />, name: 'Gifts' },
                    { icon: <Mail size={24} className="text-gray-700" />, name: 'Invites' },
                    { icon: <Sparkles size={24} className="text-gray-700" />, name: 'More' },
                ].map((item, index) => (
                    <Link href="/vendors" key={index}>
                      <div className="flex flex-col items-center">
                          <div className="bg-gray-100 rounded-lg p-3">{item.icon}</div>
                          <span className="text-xs mt-1">{item.name}</span>
                      </div>
                    </Link>
                ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">Vendor Recommendations</h2>
               <Link href="/vendors">
                  <Button variant="link" className="text-pink-500">See all</Button>
                </Link>
            </div>
            <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
                {[
                    { name: 'Elois Wedding Planner', category: 'Wedding Planner', rating: '5.0', image: 'https://placehold.co/600x400.png', hint: 'wedding planner flatlay' },
                    { name: 'The Ritz-Carlton', category: 'Venue', rating: '4.9', image: 'https://placehold.co/600x400.png', hint: 'luxury hotel ballroom' },
                    { name: 'Axioo Photography', category: 'Photographer', rating: '4.9', image: 'https://placehold.co/600x400.png', hint: 'wedding photography' },
                ].map((vendor, index) => (
                    <Card key={index} className="overflow-hidden rounded-sm">
                        <CardContent className="p-0 flex md:flex-col">
                           <div className="w-1/3 md:w-full">
                            <Image src={vendor.image} alt={vendor.name} width={400} height={400} className="object-cover h-full w-full aspect-video" data-ai-hint={vendor.hint} />
                           </div>
                           <div className="p-2 w-2/3 md:w-full">
                                <h3 className="font-bold">{vendor.name}</h3>
                                <p className="text-xs text-gray-500">{vendor.category}</p>
                                <div className="flex items-center mt-1">
                                    <Heart size={12} className="text-yellow-500 fill-current" />
                                    <span className="text-xs ml-1">{vendor.rating}</span>
                                </div>
                           </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>

        </main>
      </div>

      <div className="pb-20 md:pb-0">
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden">
          <div className="flex justify-around py-1">
            <Link href="/" className="flex flex-col items-center text-pink-500">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-gray-500">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-gray-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-gray-500">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-gray-500">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
