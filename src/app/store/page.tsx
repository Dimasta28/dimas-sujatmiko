
'use client';
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User, Percent, Package, MapPin, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Separator } from '@/components/ui/separator';

const categories = [
    { name: 'All Inclusive', icon: <Heart className="w-6 h-6" />, link: '/store/all-inclusive' },
    { name: 'Venue Deals', icon: <Building className="w-6 h-6" />, link: '#' },
    { name: 'Deals', icon: <Percent className="w-6 h-6" />, link: '#' },
    { name: 'All Products', icon: <Package className="w-6 h-6" />, link: '#' },
]

const allInclusivePackages = [
    { 
        name: 'All In Premium Package', 
        vendor: 'by FIOR - Wedding Package',
        originalPrice: 'IDR 350,000,000', 
        discountedPrice: 'IDR 332,500,000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        hint: 'premium wedding package',
        save: '17.5jt',
        location: 'Jakarta, ID',
        tags: ['Include WO', 'Decoration', '+5'],
        slug: 'all-in-premium'
    },
    { 
        name: 'Java Paragon Hotel', 
        vendor: 'by ELOIS Wedding&E',
        originalPrice: 'IDR 151,350,000', 
        discountedPrice: 'IDR 143,782,500', 
        image: 'https://images.unsplash.com/photo-1518199249736-6f71a2a41738?q=80&w=400&h=400&fit=crop', 
        hint: 'hotel wedding package',
        save: '7.6jt',
        location: 'Surabaya, ID',
        tags: ['200 pax', 'All in Pa'],
        slug: 'java-paragon-hotel'
    },
    { 
        name: 'Luxury Beach Wedding', 
        vendor: 'by Bali Signature',
        originalPrice: 'IDR 500,000,000', 
        discountedPrice: 'IDR 475,000,000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        hint: 'luxury beach wedding',
        save: '25jt',
        location: 'Bali, ID',
        tags: ['Beachfront', '5-star', '+8'],
        slug: 'luxury-beach-wedding'
    },
    { 
        name: 'Garden Party Intimate', 
        vendor: 'by Jakarta Wedding Co.',
        originalPrice: 'IDR 120,000,000', 
        discountedPrice: 'IDR 110,000,000', 
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        hint: 'intimate garden wedding',
        save: '10jt',
        location: 'Jakarta, ID',
        tags: ['50 pax', 'Outdoor', '+3'],
        slug: 'garden-party-intimate'
    },
    { 
        name: 'Classic Ballroom Grand', 
        vendor: 'by Bandung Royal Wedding',
        originalPrice: 'IDR 250,000,000', 
        discountedPrice: 'IDR 235,000,000', 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=400&h=400&fit=crop', 
        hint: 'grand ballroom wedding',
        save: '15jt',
        location: 'Bandung, ID',
        tags: ['500 pax', 'Indoor', '+7'],
        slug: 'classic-ballroom-grand'
    },
]


export default function StorePage() {

  return (
    <div className="bg-background text-foreground min-h-screen">
       <Header />
      <div className="font-body">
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
            
             <div className="px-4 md:px-8">
                <div className="grid grid-cols-4 gap-2 text-center md:flex md:justify-start md:gap-4">
                    {categories.map((category, index) => (
                        <Link href={category.link} key={index} className="flex flex-col items-center space-y-2 md:flex-row md:space-y-0 md:space-x-2 md:bg-primary/10 md:text-primary md:px-3 md:py-2 md:rounded-lg">
                              <div className="bg-primary/10 text-primary rounded-full p-4 w-14 h-14 flex items-center justify-center md:bg-transparent md:p-0 md:w-auto md:h-auto">
                                {category.icon}
                              </div>
                              <span className="text-xs text-center md:text-sm">{category.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
            
            <Separator className="my-6" />

            <div className="space-y-4">
                <div className="flex justify-between items-center px-4">
                    <h2 className="font-bold text-lg">All Inclusive Package</h2>
                    <Link href="/store/all-inclusive">
                      <Button variant="link" className="text-primary">View All</Button>
                    </Link>
                </div>
                <div className="md:grid md:grid-cols-3 md:gap-4 md:px-4">
                  <div className="md:col-span-3">
                    <Carousel
                        opts={{
                            align: "start",
                            loop: false,
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="-ml-2 md:ml-0">
                            {allInclusivePackages.map((pkg, index) => (
                                 <CarouselItem key={index} className="pl-4 basis-3/4 md:basis-1/3 lg:basis-1/5 md:pl-2">
                                    <Link href={`/store/package-detail?package=${pkg.slug}`}>
                                        <Card className="rounded-lg overflow-hidden relative bg-card">
                                            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Save {pkg.save}</div>
                                            <Image src={pkg.image} alt={pkg.name} width={400} height={400} className="w-full object-cover aspect-square" data-ai-hint={pkg.hint} />
                                            <CardContent className="p-3 space-y-1">
                                                <div className="flex items-center text-xs text-muted-foreground">
                                                    <MapPin size={12} className="mr-1" /> {pkg.location}
                                                </div>
                                                <h3 className="text-sm font-bold truncate text-foreground">{pkg.name}</h3>
                                                <p className="text-xs text-muted-foreground">{pkg.vendor}</p>
                                                <p className="text-xs text-muted-foreground line-through">{pkg.originalPrice}</p>
                                                <p className="text-sm font-bold text-red-600">{pkg.discountedPrice}</p>
                                                <div className="flex items-center space-x-2 pt-1">
                                                    {pkg.tags.map((tag, i) => (
                                                        <span key={i} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded">{tag}</span>
                                                    ))}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                  </div>
                </div>
            </div>
        </main>
      </div>
        <div className="pb-20 md:pb-0">
            <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
              <div className="flex justify-around py-2">
                <Link href="/" className="flex flex-col items-center text-muted-foreground hover:text-primary">
                  <HomeIcon size={24} />
                  <span className="text-xs mt-1">Home</span>
                </Link>
                <Link href="/vendors" className="flex flex-col items-center text-muted-foreground hover:text-primary">
                  <Users size={24} />
                  <span className="text-xs mt-1">Vendors</span>
                </Link>
                <Link href="/store" className="flex flex-col items-center text-primary">
                  <Store size={24} />
                  <span className="text-xs mt-1">Store</span>
                </Link>
                <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground hover:text-primary">
                  <Heart size={24} />
                  <span className="text-xs mt-1">Inspirations</span>
                </Link>
                <Link href="/profile" className="flex flex-col items-center text-muted-foreground hover:text-primary">
                  <User size={24} />
                  <span className="text-xs mt-1">Profile</span>
                </Link>
              </div>
            </nav>
        </div>
    </div>
  );
}
