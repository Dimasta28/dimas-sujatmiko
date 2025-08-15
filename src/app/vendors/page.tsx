
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingBag, Bell, MessageCircle, ChevronRight, Flower2, Utensils, Building, Camera, Gift, Tv, Users, Mic, Film, Plane, Sparkles, Gem, Briefcase, Brush, ListChecks, Heart } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { Home as HomeIcon, Users as UsersIcon, Store, Heart as HeartIcon, User } from 'lucide-react';
import React, { useState } from "react";

const categories = [
    { name: "Bridestory Exclusive Offer", image: "https://placehold.co/300x200.png", hint: "exclusive offer", icon: <span className="font-bold text-lg text-white">b</span> },
    { name: "Wedding Accessories", image: "https://placehold.co/300x200.png", hint: "wedding accessories", icon: <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5"/><path d="M18.3 12a.3.3 0 0 1-.3-.3V7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v4.7a.3.3 0 0 1-.3.3.3.3 0 0 1-.3-.3V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4.7a.3.3 0 0 1-.3.3Z"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m12 12 1 3 2-2.5-2-2.5-2 2.5 2 2.5Z"/></svg> },
    { name: "Favor & Gifts", image: "https://placehold.co/300x200.png", hint: "wedding favor", icon: <Gift size={48} className="text-white" /> },
    { name: "Dress & Attire", image: "https://placehold.co/300x200.png", hint: "wedding dress", icon: <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v5c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4V3"/><path d="M12 12s-4-2-4-8"/><path d="M12 12s4-2 4-8"/><path d="M4 21h16"/><path d="m12 12-1.5 9h3L12 12Z"/></svg> },
    { name: "Bridal", image: "https://placehold.co/300x200.png", hint: "bride portrait", icon: <Heart size={48} className="text-white" /> },
    { name: "Online Services", image: "https://placehold.co/300x200.png", hint: "online service", icon: <Tv size={48} className="text-white" /> },
    { name: "Men's Formal Wear", image: "https://placehold.co/300x200.png", hint: "tuxedo", icon: <Users size={48} className="text-white" /> },
    { name: "Wedding Planning", image: "https://placehold.co/300x200.png", hint: "wedding planning", icon: <ListChecks size={48} className="text-white" /> },
    { name: "Hair & Makeup", image: "https://placehold.co/300x200.png", hint: "makeup artist", icon: <Brush size={48} className="text-white" /> },
    { name: "Photography", image: "https://placehold.co/300x200.png", hint: "wedding photography", icon: <Camera size={48} className="text-white" /> },
    { name: "Decoration & Lighting", image: "https://placehold.co/300x200.png", hint: "wedding decoration", icon: <Sparkles size={48} className="text-white" /> },
    { name: "Entertainment", image: "https://placehold.co/300x200.png", hint: "wedding band", icon: <Mic size={48} className="text-white" /> },
    { name: "Videography", image: "https://placehold.co/300x200.png", hint: "videography", icon: <Film size={48} className="text-white" /> },
    { name: "Food & Beverage", image: "https://placehold.co/300x200.png", hint: "wedding catering", icon: <Utensils size={48} className="text-white" /> },
    { name: "Invitations", image: "https://placehold.co/300x200.png", hint: "wedding invitation", icon: <Briefcase size={48} className="text-white" /> },
    { name: "Venue", image: "https://placehold.co/300x200.png", hint: "wedding venue", icon: <Building size={48} className="text-white" /> },
    { name: "Men Accessories", image: "https://placehold.co/300x200.png", hint: "cufflinks", icon: <Gem size={48} className="text-white" /> },
    { name: "Jewelry", image: "https://placehold.co/300x200.png", hint: "wedding rings", icon: <Gem size={48} className="text-white" /> },
    { name: "Event Rentals", image: "https://placehold.co/300x200.png", hint: "event rentals", icon: <Briefcase size={48} className="text-white" /> },
    { name: "Honeymoon", image: "https://placehold.co/300x200.png", hint: "honeymoon beach", icon: <Plane size={48} className="text-white" /> },
];

export default function VendorsPage() {
  const [searchOptions, setSearchOptions] = useState({
    category: 'All Categories',
    location: 'Indonesia',
    budget: 'All Budgets',
  });

  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen">
      <header className="sticky top-0 z-10 bg-white flex justify-between items-center p-2 shadow-sm md:px-6">
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1.5 w-full mr-2 md:w-auto md:flex-grow md:max-w-md">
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

      <main className="p-4 md:grid md:grid-cols-3 md:gap-8 md:max-w-7xl md:mx-auto lg:grid-cols-4">
        <aside className="hidden md:block md:col-span-1 lg:col-span-1">
          <div className="sticky top-20">
            <h2 className="text-lg font-bold mb-4">Search vendor based on:</h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('All Categories clicked')}>
                {searchOptions.category} <ChevronRight size={20} />
              </Button>
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('Location clicked')}>
                {searchOptions.location} <ChevronRight size={20} />
              </Button>
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('Budget clicked')}>
                {searchOptions.budget} <ChevronRight size={20} />
              </Button>
              
              <Button className="w-full bg-primary text-primary-foreground rounded-full h-12" onClick={() => console.log('Search Vendors:', searchOptions)}>Search Vendors</Button>
            </div>
          </div>
        </aside>

        <div className="md:hidden space-y-6">
          <div>
            <h2 className="text-lg font-bold mb-4">Search vendor based on:</h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('All Categories clicked')}>
                {searchOptions.category} <ChevronRight size={20} />
              </Button>
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('Location clicked')}>
                {searchOptions.location} <ChevronRight size={20} />
              </Button>
              <Button variant="outline" className="w-full justify-between text-gray-600 font-normal rounded-full" onClick={() => console.log('Budget clicked')}>
                {searchOptions.budget} <ChevronRight size={20} />
              </Button>
              
              <Button className="w-full bg-primary text-primary-foreground rounded-full h-12" onClick={() => console.log('Search Vendors:', searchOptions)}>Search Vendors</Button>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-0 md:col-span-2 lg:col-span-3">
          <h2 className="text-lg font-bold mb-4">Browse Categories</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Card key={index} className="overflow-hidden rounded-lg relative aspect-square cursor-pointer hover:shadow-lg transition-shadow">
                <Image src={category.image} alt={category.name} width={300} height={300} className="w-full h-full object-cover" data-ai-hint={category.hint}/>
                <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center p-2 text-center">
                  {category.icon}
                  <h3 className="text-white font-semibold mt-2">{category.name}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
      </main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden">
          <div className="flex justify-around py-2">
            <Link href="/" className="flex flex-col items-center text-gray-500">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-pink-500">
              <UsersIcon size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-gray-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-gray-500">
              <HeartIcon size={24} />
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
