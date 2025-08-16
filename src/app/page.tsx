
'use client';
import { ListChecks, Award, Sparkles, Utensils, Camera, Flower2, Gift, Mail, Globe, Building, CalendarHeart, FilePenLine, Briefcase } from 'lucide-react';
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
import { Separator } from '@/components/ui/separator';


export default function Home() {
  
  const vendorCategories = [
    { icon: <Building size={24} className="text-foreground" />, name: 'Venue', slug: 'venue' },
    { icon: <Camera size={24} className="text-foreground" />, name: 'Photo', slug: 'photographer' },
    { icon: <Flower2 size={24} className="text-foreground" />, name: 'Decor', slug: 'decoration' },
    { icon: <Utensils size={24} className="text-foreground" />, name: 'Catering', slug: 'catering' },
    { icon: <ListChecks size={24} className="text-foreground" />, name: 'Planner', slug: 'wedding-planner' },
    { icon: <Gift size={24} className="text-foreground" />, name: 'Gifts', slug: 'gifts' },
    { icon: <Mail size={24} className="text-foreground" />, name: 'Invites', slug: 'invitations' },
    { icon: <Sparkles size={24} className="text-foreground" />, name: 'More', slug: 'more' },
];

  return (
    <div className="bg-background text-foreground w-full">
       <Header />
      <div className="md:px-4">
        <main className="space-y-6 md:pt-6">
          <Carousel 
              className="w-full"
              opts={{
                align: "center",
                loop: true,
              }}
          >
            <CarouselContent className="-ml-2 md:-ml-4">
                <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                  <Link href="/store">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
                          <Image
                            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&h=350&fit=crop"
                            alt="Bride Deals"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding deals promotion"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col items-start justify-center p-6">
                             <h2 className="text-gray-800 font-bold text-2xl md:text-3xl">Bride<span className="text-yellow-500">deals</span></h2>
                             <p className="text-gray-700 text-md md:text-lg mt-1">Produk & Jasa Pernikahan Serba Untung!</p>
                             <Button className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full text-xs md:text-sm">Cari Deals Sekarang!</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </Link>
                </CarouselItem>
                <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                  <Link href="/inspirations/blog">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
                           <Image
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&h=350&fit=crop"
                            alt="Bride Market"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding exhibition"
                          />
                           <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-6 text-center">
                              <p className="text-xs tracking-widest">The Leading Wedding Exhibition in Indonesia</p>
                              <h2 className="font-bold text-3xl md:text-5xl mt-2">Bride<span className="font-light">market</span></h2>
                              <p className="text-lg md:text-2xl mt-4">4 – 7 SEPT 2025</p>
                              <p className="text-sm md:text-lg">Hall 3 - 3A, ICE BSD</p>
                           </div>
                        </CardContent>
                      </Card>
                    </div>
                  </Link>
                </CarouselItem>
                <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                  <Link href="/vendors">
                    <div className="p-1">
                      <Card className="overflow-hidden rounded-lg">
                        <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
                           <Image
                            src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&h=350&fit=crop"
                            alt="Hilda by Bride"
                            width={800}
                            height={350}
                            className="w-full h-full object-cover"
                            data-ai-hint="wedding planning service"
                          />
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-end justify-center text-right p-6 text-white">
                                <h2 className="font-bold text-2xl md:text-3xl">hilda</h2>
                                <p className="text-sm md:text-md">by Bride</p>
                                <p className="text-lg md:text-2xl mt-4 max-w-xs">Wujudkan Perayaan Pernikahan Impianmu bersama Hilda by Bride</p>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </Link>
                </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
            <CarouselNext className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
          </Carousel>
          
          <div className="p-4 md:p-0">
             <Card>
                <CardContent className="p-4 grid grid-cols-2 gap-4">
                  <Link href="/weddingsite" className="flex items-start space-x-3 cursor-pointer">
                    <CalendarHeart className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">Weddingsite</p>
                        <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">New</span>
                      </div>
                      <p className="text-xs text-primary">Manage Weddingsite</p>
                    </div>
                  </Link>
                  <Link href="/organizer" className="flex items-start space-x-3 cursor-pointer">
                    <Briefcase className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Wedding Organizer</p>
                      <p className="text-xs text-primary">Manage Organizer</p>
                    </div>
                  </Link>
                  <div className="flex items-start space-x-3 cursor-pointer" onClick={() => console.log('Points clicked')}>
                    <Award className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Wedding Points</p>
                      <p className="text-xs text-primary">Learn More</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 cursor-pointer" onClick={() => console.log('Detail clicked')}>
                    <FilePenLine className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Wedding Detail</p>
                      <p className="text-xs text-primary">Manage Details</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
          </div>
          
          <Separator className="my-6" />

          <div className="space-y-4 p-4 md:p-0">
            <div className="flex justify-between items-center">
                <h2 className="font-bold text-lg">Find Vendors</h2>
                <Link href="/vendors">
                  <Button variant="link" className="text-primary">See all</Button>
                </Link>
            </div>
            <div className="grid grid-cols-4 gap-4 text-center md:grid-cols-8">
                {vendorCategories.map((item) => (
                    <Link href={`/vendors/${item.slug}`} key={item.slug}>
                      <div className="flex flex-col items-center">
                          <div className="bg-muted rounded-lg p-3">{item.icon}</div>
                          <span className="text-xs mt-1">{item.name}</span>
                      </div>
                    </Link>
                ))}
            </div>
          </div>

          <Separator className="my-6" />

          <div className="space-y-4 p-4 md:p-0">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">Vendor Recommendations</h2>
               <Link href="/vendors">
                  <Button variant="link" className="text-primary">See all</Button>
                </Link>
            </div>
            <div className="space-y-2 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
                {[
                    { name: 'Elois Wedding Planner', category: 'Wedding Planner', rating: '5.0', image: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=600&h=400&fit=crop', hint: 'wedding planner flatlay' },
                    { name: 'The Ritz-Carlton', category: 'Venue', rating: '4.9', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=400&fit=crop', hint: 'luxury hotel ballroom' },
                    { name: 'Axioo Photography', category: 'Photographer', rating: '4.9', image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=400&fit=crop', hint: 'wedding photography' },
                ].map((vendor, index) => (
                    <Card key={index} className="overflow-hidden rounded-sm">
                        <CardContent className="p-0 flex md:flex-col">
                           <div className="w-1/3 md:w-full">
                            <Image src={vendor.image} alt={vendor.name} width={400} height={400} className="object-cover h-full w-full aspect-video" data-ai-hint={vendor.hint} />
                           </div>
                           <div className="p-2 w-2/3 md:w-full">
                                <h3 className="font-bold">{vendor.name}</h3>
                                <p className="text-xs text-muted-foreground">{vendor.category}</p>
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
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
          <div className="flex justify-around py-1">
            <Link href="/" className="flex flex-col items-center text-primary">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-muted-foreground">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-muted-foreground">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-muted-foreground">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
