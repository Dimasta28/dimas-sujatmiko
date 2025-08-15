
'use client';
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User, Search, ShoppingBag, Bell, MessageCircle, List, Percent, Package, MapPin, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const featuredContent = [
    { title: 'Trend, Inspirasi, & Tips Pernikahan', subtitle: 'Hanya di The Bridestory Blog', image: 'https://placehold.co/600x300.png', hint: 'wedding inspiration' },
    { title: 'Belanja Produk Pernikahan', subtitle: 'Diskon hingga Jutaan Rupiah', image: 'https://placehold.co/600x300.png', hint: 'wedding shopping' },
];

const categories = [
    { name: 'All Inclusive Package', icon: <Heart className="w-6 h-6" />, link: '/store/all-inclusive' },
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
        image: 'https://placehold.co/400x400.png', 
        hint: 'premium wedding package',
        save: '17.5jt',
        location: 'Jakarta, ID',
        tags: ['Include WO', 'Decoration', '+5']
    },
    { 
        name: 'Java Paragon Hotel', 
        vendor: 'by ELOIS Wedding&E',
        originalPrice: 'IDR 151,350,000', 
        discountedPrice: 'IDR 143,782,500', 
        image: 'https://placehold.co/400x400.png', 
        hint: 'hotel wedding package',
        save: '7.6jt',
        location: 'Surabaya, ID',
        tags: ['200 pax', 'All in Pa']
    },
    { 
        name: 'Luxury Beach Wedding', 
        vendor: 'by Bali Signature',
        originalPrice: 'IDR 500,000,000', 
        discountedPrice: 'IDR 475,000,000', 
        image: 'https://placehold.co/400x400.png', 
        hint: 'luxury beach wedding',
        save: '25jt',
        location: 'Bali, ID',
        tags: ['Beachfront', '5-star', '+8']
    },
]


export default function StorePage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center p-2 sticky top-0 bg-white z-10 shadow-sm md:px-4">
            <div className="flex items-center bg-gray-100 rounded-full px-2 py-1.5 w-full mr-2">
                <Search className="text-gray-500" size={20} />
                <input 
                  type="text" 
                  placeholder="Search in Store" 
                  className="bg-transparent ml-2 focus:outline-none w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex items-center space-x-2">
                <ShoppingBag className="text-gray-600" onClick={() => console.log('Shopping bag clicked')} />
                <div className="relative">
                    <Bell className="text-gray-600" onClick={() => console.log('Notifications clicked')} />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                </div>
                <div className="relative">
                    <MessageCircle className="text-gray-600" onClick={() => console.log('Messages clicked')} />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                </div>
            </div>
        </header>

        <main className="space-y-6">
            <div className="p-2 md:p-4">
                <Carousel className="w-full">
                    <CarouselContent>
                        {featuredContent.map((content, index) => (
                            <CarouselItem key={index}>
                                <div className="px-1">
                                    <Card className="overflow-hidden rounded-lg">
                                        <CardContent className="relative flex aspect-video items-center justify-center p-0">
                                            <Image
                                              src={content.image}
                                              alt={content.title}
                                              width={1200}
                                              height={600}
                                              className="w-full h-full object-cover"
                                              data-ai-hint={content.hint}
                                            />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-start justify-end p-4">
                                                <p className="text-white text-sm">{content.subtitle}</p>
                                                <h3 className="text-white font-bold text-xl">{content.title}</h3>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
            
            <div className="px-4">
                <Button variant="outline" className="w-full justify-center text-gray-700">
                    <List className="mr-2" /> My Order
                </Button>
            </div>

            <div className="px-4 grid grid-cols-4 gap-2 text-center">
                {categories.map((category, index) => (
                    <Link href={category.link} key={index}>
                      <div className="flex flex-col items-center">
                          <div className="bg-pink-100 text-pink-500 rounded-lg p-3 aspect-square flex items-center justify-center w-full">
                            {category.icon}
                          </div>
                          <span className="text-xs mt-1">{category.name}</span>
                      </div>
                    </Link>
                ))}
            </div>
            
            <div className="space-y-4">
                <div className="flex justify-between items-center px-4">
                    <h2 className="font-bold text-lg">All Inclusive Package</h2>
                    <Link href="/store/all-inclusive">
                      <Button variant="link" className="text-pink-500">View All</Button>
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
                                 <CarouselItem key={index} className="pl-4 basis-3/4 md:basis-1/3 md:pl-2">
                                    <Card className="rounded-lg overflow-hidden relative">
                                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Save {pkg.save}</div>
                                        <Image src={pkg.image} alt={pkg.name} width={400} height={400} className="w-full object-cover aspect-square" data-ai-hint={pkg.hint} />
                                        <CardContent className="p-3 space-y-1">
                                            <div className="flex items-center text-xs text-gray-500">
                                                <MapPin size={12} className="mr-1" /> {pkg.location}
                                            </div>
                                            <h3 className="text-sm font-bold truncate">{pkg.name}</h3>
                                            <p className="text-xs text-gray-500">{pkg.vendor}</p>
                                            <p className="text-xs text-gray-400 line-through">{pkg.originalPrice}</p>
                                            <p className="text-sm font-bold text-red-600">{pkg.discountedPrice}</p>
                                            <div className="flex items-center space-x-2 pt-1">
                                                {pkg.tags.map((tag, i) => (
                                                    <span key={i} className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded">{tag}</span>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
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
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden">
              <div className="flex justify-around py-2">
                <Link href="/" className="flex flex-col items-center text-gray-500">
                  <HomeIcon size={24} />
                  <span className="text-xs mt-1">Home</span>
                </Link>
                <Link href="/vendors" className="flex flex-col items-center text-gray-500">
                  <Users size={24} />
                  <span className="text-xs mt-1">Vendors</span>
                </Link>
                <Link href="/store" className="flex flex-col items-center text-pink-500">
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
