
'use client';
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User, Search, ShoppingBag, Bell, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import React, { useState } from 'react';

const featuredProducts = [
    { name: 'Elegant Wedding Gown', price: 'IDR 25,000,000', image: 'https://placehold.co/600x300.png', hint: 'wedding gown' },
    { name: 'Classic Tuxedo', price: 'IDR 8,000,000', image: 'https://placehold.co/600x300.png', hint: 'tuxedo' },
    { name: 'Diamond Wedding Ring', price: 'IDR 50,000,000', image: 'https://placehold.co/600x300.png', hint: 'wedding ring' },
];

const products = [
    { name: 'Elegant Wedding Gown', price: 'IDR 25,000,000', image: 'https://placehold.co/400x600.png', hint: 'wedding gown' },
    { name: 'Classic Tuxedo', price: 'IDR 8,000,000', image: 'https://placehold.co/400x600.png', hint: 'tuxedo' },
    { name: 'Diamond Wedding Ring', price: 'IDR 50,000,000', image: 'https://placehold.co/400x600.png', hint: 'wedding ring' },
    { name: 'Floral Bridesmaid Dress', price: 'IDR 2,000,000', image: 'https://placehold.co/400x600.png', hint: 'bridesmaid dress' },
    { name: 'Wedding Souvenirs', price: 'IDR 50,000', image: 'https://placehold.co/400x600.png', hint: 'wedding souvenir' },
    { name: 'Invitation Cards', price: 'IDR 25,000', image: 'https://placehold.co/400x600.png', hint: 'invitation card' },
]

export default function StorePage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen pb-20">
        <header className="flex justify-between items-center p-2 sticky top-0 bg-white z-10 shadow-sm">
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

        <main className="p-4 space-y-6">
            <Carousel className="w-full mb-6 -mx-0.5">
                <CarouselContent>
                    {featuredProducts.map((product, index) => (
                        <CarouselItem key={index}>
                            <div className="p-0.5">
                                <Card>
                                    <CardContent className="relative flex aspect-[2/1] items-center justify-center p-0 overflow-hidden rounded-sm">
                                        <Image
                                          src={product.image}
                                          alt={product.name}
                                          width={600}
                                          height={300}
                                          className="w-full h-full object-cover"
                                          data-ai-hint={product.hint}
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-3">
                                            <h3 className="text-white font-bold text-lg">{product.name}</h3>
                                            <p className="text-white">{product.price}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
            
            <div className="grid grid-cols-2 gap-4">
                {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map((product, index) => (
                    <Card key={index} className="rounded-lg overflow-hidden">
                        <Image src={product.image} alt={product.name} width={400} height={400} className="w-full object-cover aspect-square" data-ai-hint={product.hint} />
                        <CardContent className="p-2">
                            <h3 className="text-sm font-semibold truncate">{product.name}</h3>
                            <p className="text-sm font-bold">{product.price}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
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
  );
}
