
'use client';
import { ListChecks, Award, Sparkles, Utensils, Camera, Flower2, Gift, Mail, Globe, Building } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';
import { Header } from '@/components/Header';
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';


export default function Home() {
  
  return (
    <div className="bg-white text-gray-800 font-sans w-full">
       <Header />
      <div className="md:px-4">
        <main className="p-4 space-y-6 md:p-0">
          <div className="md:hidden">
             <Carousel 
                className="w-full"
                opts={{
                  align: "start",
                }}
            >
              <CarouselContent>
                  <CarouselItem>
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[4/3] items-center justify-center p-0">
                          <Image
                            src="https://placehold.co/800x600.png"
                            alt="Bridestory Deals"
                            width={800}
                            height={600}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding deals promotion"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col items-start justify-center p-6">
                             <h2 className="text-gray-800 font-bold text-2xl">bridestory<span className="text-yellow-500">deals</span></h2>
                             <p className="text-gray-700 text-lg mt-1">Produk & Jasa Pernikahan Serba Untung!</p>
                             <Button className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full">Cari Deals Sekarang!</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[4/3] items-center justify-center p-0">
                           <Image
                            src="https://placehold.co/800x600.png"
                            alt="Bridestory Market"
                            width={800}
                            height={600}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding exhibition"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-6">
                              <p className="text-xs tracking-widest">The Leading Wedding Exhibition in Indonesia</p>
                              <h2 className="font-bold text-4xl mt-2">bridestory<span className="font-light">market</span></h2>
                              <p className="text-xl mt-4">4 – 7 SEPT 2025</p>
                              <p className="text-md">Hall 3 - 3A, ICE BSD</p>
                           </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[4/3] items-center justify-center p-0">
                           <Image
                            src="https://placehold.co/800x600.png"
                            alt="Hilda by Bridestory"
                            width={800}
                            height={600}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding planning service"
                          />
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-end justify-center text-right p-6 text-white">
                                <h2 className="font-bold text-3xl">hilda</h2>
                                <p className="text-md">by Bridestory</p>
                                <p className="text-xl mt-4 max-w-xs">Wujudkan Perayaan Pernikahan Impianmu bersama Hilda by Bridestory</p>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
          <div className="hidden md:block">
            <Carousel 
                className="w-full"
                opts={{
                  align: "center",
                  loop: true,
                }}
            >
              <CarouselContent className="-ml-4">
                  <CarouselItem className="md:basis-auto pl-4">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[16/7] items-center justify-center p-0">
                          <Image
                            src="https://placehold.co/800x350.png"
                            alt="Bridestory Deals"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding deals promotion"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col items-start justify-center p-6">
                             <h2 className="text-gray-800 font-bold text-3xl">bridestory<span className="text-yellow-500">deals</span></h2>
                             <p className="text-gray-700 text-lg mt-1">Produk & Jasa Pernikahan Serba Untung!</p>
                             <Button className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full">Cari Deals Sekarang!</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                  <CarouselItem className="md:basis-auto pl-4">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[16/7] items-center justify-center p-0">
                           <Image
                            src="https://placehold.co/800x350.png"
                            alt="Bridestory Market"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding exhibition"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-6">
                              <p className="text-xs tracking-widest">The Leading Wedding Exhibition in Indonesia</p>
                              <h2 className="font-bold text-5xl mt-2">bridestory<span className="font-light">market</span></h2>
                              <p className="text-2xl mt-4">4 – 7 SEPT 2025</p>
                              <p className="text-lg">Hall 3 - 3A, ICE BSD</p>
                           </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                  <CarouselItem className="md:basis-auto pl-4">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-[16/7] items-center justify-center p-0">
                           <Image
                            src="https://placehold.co/800x350.png"
                            alt="Hilda by Bridestory"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding planning service"
                          />
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-end justify-center text-right p-6 text-white">
                                <h2 className="font-bold text-3xl">hilda</h2>
                                <p className="text-md">by Bridestory</p>
                                <p className="text-2xl mt-4 max-w-xs">Wujudkan Perayaan Pernikahan Impianmu bersama Hilda by Bridestory</p>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="absolute left-8 top-1/2 -translate-y-1/2 z-10" />
              <CarouselNext className="absolute right-8 top-1/2 -translate-y-1/2 z-10" />
            </Carousel>
          </div>
          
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
