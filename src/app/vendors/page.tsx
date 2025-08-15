
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Search, ShoppingBag, Bell, MessageCircle, ChevronRight, Flower2, Utensils } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import React, { useState } from "react";

const categories = [
    { name: "All Vendors", image: "https://placehold.co/300x200.png", hint: "wedding guests" },
    { name: "Boutonnieres & Corsages", image: "https://placehold.co/300x200.png", hint: "corsage flower", icon: <Flower2 size={48} className="text-white" /> },
    { name: "Bridal", image: "https://placehold.co/300x200.png", hint: "bride portrait", icon: <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dress"><path d="M6 3v5c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4V3"/><path d="M12 12s-4-2-4-8"/><path d="M12 12s4-2 4-8"/><path d="M4 21h16"/><path d="m12 12-1.5 9h3L12 12Z"/></svg> },
    { name: "Catering", image: "https://placehold.co/300x200.png", hint: "wedding catering", icon: <Utensils size={48} className="text-white" /> },
    { name: "Venue", image: "https://placehold.co/300x200.png", hint: "wedding venue" },
    { name: "Photography", image: "https://placehold.co/300x200.png", hint: "wedding photography" },
];

export default function VendorsPage() {
  const [searchOptions, setSearchOptions] = useState({
    category: 'All Categories',
    location: 'Indonesia',
    budget: 'All Budgets',
    bridestoryPay: 'none',
    dealsOnly: 'none',
  });

  const handleBridestoryPayChange = (value: string) => {
    setSearchOptions(prev => ({...prev, bridestoryPay: value}));
  }

  const handleDealsOnlyChange = (value: string) => {
    setSearchOptions(prev => ({...prev, dealsOnly: value}));
  }

  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen pb-20">
      <header className="sticky top-0 z-10 bg-white flex justify-between items-center p-2 shadow-sm">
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

      <main className="p-4 space-y-6">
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
            
            <RadioGroup value={searchOptions.bridestoryPay} onValueChange={handleBridestoryPayChange} className="space-y-3">
              <div className="flex items-center justify-between w-full p-3 border rounded-full">
                <Label htmlFor="bridestory-pay" className="font-normal text-gray-600">Show Bridestory Pay vendors only</Label>
                <RadioGroupItem value="bridestory-pay" id="bridestory-pay" />
              </div>
            </RadioGroup>
            <RadioGroup value={searchOptions.dealsOnly} onValueChange={handleDealsOnlyChange} className="space-y-3">
              <div className="flex items-center justify-between w-full p-3 border rounded-full">
                <Label htmlFor="deals-only" className="font-normal text-gray-600">Only show vendors with Deals</Label>
                <RadioGroupItem value="deals-only" id="deals-only" />
              </div>
            </RadioGroup>

            <Button className="w-full bg-primary text-primary-foreground rounded-full h-12" onClick={() => console.log('Search Vendors:', searchOptions)}>Search Vendors</Button>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-4">Browse Categories</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="overflow-hidden rounded-lg relative aspect-square">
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
