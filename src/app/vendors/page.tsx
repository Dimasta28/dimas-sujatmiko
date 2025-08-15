
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, MapPin, ShoppingBag, Bell, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import React, { useState } from "react";


const vendors = [
  {
    name: "The Ritz-Carlton",
    category: "Venue",
    location: "Jakarta",
    price: "IDR 500,000,000",
    image: "https://placehold.co/600x400.png",
    hint: "luxury hotel"
  },
  {
    name: "Hotel Mulia Senayan",
    category: "Venue",
    location: "Jakarta",
    price: "IDR 600,000,000",
    image: "https://placehold.co/600x400.png",
    hint: "modern ballroom"
  },
  {
    name: "Caterindo",
    category: "Catering",
    location: "Jakarta",
    price: "IDR 150,000/pax",
    image: "https://placehold.co/600x400.png",
    hint: "wedding food"
  },
  {
    name: "Al's Catering",
    category: "Catering",
    location: "Jakarta",
    price: "IDR 250,000/pax",
    image: "https://placehold.co/600x400.png",
    hint: "gourmet catering"
  },
  {
    name: "Glamour Decor",
    category: "Decoration",
    location: "Jakarta",
    price: "IDR 100,000,000",
    image: "https://placehold.co/600x400.png",
    hint: "wedding decoration"
  },
    {
    name: "Axioo Photography",
    category: "Photography",
    location: "Jakarta",
    price: "IDR 50,000,000",
    image: "https://placehold.co/600x400.png",
    hint: "wedding photography"
  },
];

const categories = ['All', ...new Set(vendors.map(vendor => vendor.category))];

export default function VendorsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredVendors = selectedCategory === 'All' 
    ? vendors 
    : vendors.filter(vendor => vendor.category === selectedCategory);

  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen pb-20">
      <header className="flex justify-between items-center p-2">
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1.5 w-full mr-2">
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

        <div className="p-4">
            <div className="flex space-x-2 overflow-x-auto pb-2">
                {categories.map(category => (
                    <Button 
                        key={category}
                        variant={selectedCategory === category ? 'default' : 'outline'}
                        onClick={() => setSelectedCategory(category)}
                        className="rounded-full whitespace-nowrap"
                    >
                        {category}
                    </Button>
                ))}
            </div>
        </div>

      <main className="p-4 space-y-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        {filteredVendors.map((vendor, index) => (
            <Card key={index} className="overflow-hidden">
                <Image src={vendor.image} alt={vendor.name} width={300} height={200} className="w-full object-cover" data-ai-hint={vendor.hint}/>
                <CardContent className="p-2">
                    <p className="text-xs text-pink-500">{vendor.category}</p>
                    <h3 className="font-bold text-sm truncate">{vendor.name}</h3>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPin size={12} className="mr-1"/>
                        <span>{vendor.location}</span>
                    </div>
                    <p className="text-sm font-semibold mt-1">{vendor.price}</p>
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
            <Link href="/vendors" className="flex flex-col items-center text-pink-500">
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
  );
}
