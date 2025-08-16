
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Flower2, Utensils, Building, Camera, Gift, Tv, Users, Mic, Film, Plane, Sparkles, Gem, Briefcase, Brush, ListChecks, Heart } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { Home as HomeIcon, Users as UsersIcon, Store, Heart as HeartIcon, User } from 'lucide-react';
import React, { useState } from "react";
import { Header } from "@/components/Header";

const categories = [
    { name: "Bride Exclusive Offer", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=300&h=300&fit=crop", hint: "exclusive offer", icon: <span className="font-bold text-lg text-white">b</span>, slug: "exclusive-offer" },
    { name: "Wedding Accessories", image: "https://images.unsplash.com/photo-1588849533222-cd3a681d7a35?q=80&w=300&h=300&fit=crop", hint: "wedding accessories", icon: <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5"/><path d="M18.3 12a.3.3 0 0 1-.3-.3V7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v4.7a.3.3 0 0 1-.3.3.3.3 0 0 1-.3-.3V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4.7a.3.3 0 0 1-.3.3Z"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m12 12 1 3 2-2.5-2-2.5-2 2.5 2 2.5Z"/></svg>, slug: "accessories" },
    { name: "Favor & Gifts", image: "https://images.unsplash.com/photo-1526392099399-bb31ff48d7b7?q=80&w=300&h=300&fit=crop", hint: "wedding favor", icon: <Gift size={48} className="text-white" />, slug: "gifts" },
    { name: "Dress & Attire", image: "https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=300&h=300&fit=crop", hint: "wedding dress", icon: <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v5c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4V3"/><path d="M12 12s-4-2-4-8"/><path d="M12 12s4-2 4-8"/><path d="M4 21h16"/><path d="m12 12-1.5 9h3L12 12Z"/></svg>, slug: "dress-attire" },
    { name: "Bridal", image: "https://images.unsplash.com/photo-1599834562135-b6fc90e642ca?q=80&w=300&h=300&fit=crop", hint: "bride portrait", icon: <Heart size={48} className="text-white" />, slug: "bridal" },
    { name: "Online Services", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=300&h=300&fit=crop", hint: "online service", icon: <Tv size={48} className="text-white" />, slug: "online-services" },
    { name: "Men's Formal Wear", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=300&h=300&fit=crop", hint: "tuxedo", icon: <Users size={48} className="text-white" />, slug: "mens-formalwear" },
    { name: "Wedding Planning", image: "https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=300&h=300&fit=crop", hint: "wedding planning", icon: <ListChecks size={48} className="text-white" />, slug: "wedding-planner" },
    { name: "Hair & Makeup", image: "https://images.unsplash.com/photo-1633519391062-8e38883b36a7?q=80&w=300&h=300&fit=crop", hint: "makeup artist", icon: <Brush size={48} className="text-white" />, slug: "hair-makeup" },
    { name: "Photography", image: "https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=300&h=300&fit=crop", hint: "wedding photography", icon: <Camera size={48} className="text-white" />, slug: "photographer" },
    { name: "Decoration & Lighting", image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=300&h=300&fit=crop", hint: "wedding decoration", icon: <Sparkles size={48} className="text-white" />, slug: "decoration" },
    { name: "Entertainment", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=300&h=300&fit=crop", hint: "wedding band", icon: <Mic size={48} className="text-white" />, slug: "entertainment" },
    { name: "Videography", image: "https://images.unsplash.com/photo-1512213793661-39a1a4a61b2a?q=80&w=300&h=300&fit=crop", hint: "videography", icon: <Film size={48} className="text-white" />, slug: "videography" },
    { name: "Food & Beverage", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=300&h=300&fit=crop", hint: "wedding catering", icon: <Utensils size={48} className="text-white" />, slug: "catering" },
    { name: "Invitations", image: "https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=300&h=300&fit=crop", hint: "wedding invitation", icon: <Briefcase size={48} className="text-white" />, slug: "invitations" },
    { name: "Venue", image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=300&h=300&fit=crop", hint: "wedding venue", icon: <Building size={48} className="text-white" />, slug: "venue" },
    { name: "Men Accessories", image: "https://images.unsplash.com/photo-1619693132333-66f60f6f6904?q=80&w=300&h=300&fit=crop", hint: "cufflinks", icon: <Gem size={48} className="text-white" />, slug: "mens-accessories" },
    { name: "Jewelry", image: "https://images.unsplash.com/photo-1599351432838-348b6f5d8833?q=80&w=300&h=300&fit=crop", hint: "wedding rings", icon: <Gem size={48} className="text-white" />, slug: "jewelry" },
    { name: "Event Rentals", image: "https://images.unsplash.com/photo-1511527632142-94b2a69a4c82?q=80&w=300&h=300&fit=crop", hint: "event rentals", icon: <Briefcase size={48} className="text-white" />, slug: "event-rentals" },
    { name: "Honeymoon", image: "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=300&h=300&fit=crop", hint: "honeymoon beach", icon: <Plane size={48} className="text-white" />, slug: "honeymoon" },
];

export default function VendorsPage() {
  const [searchOptions, setSearchOptions] = useState({
    category: 'All Categories',
    location: 'Indonesia',
    budget: 'All Budgets',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />

      <main className="p-4 md:container md:p-0 md:pt-6">
        <div className="md:grid md:grid-cols-3 md:gap-8 lg:grid-cols-4">
            <aside className="hidden md:block md:col-span-1 lg:col-span-1">
              <div className="sticky top-36">
                <h2 className="text-lg font-bold mb-4">Search vendor based on:</h2>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('All Categories clicked')}>
                    {searchOptions.category} <ChevronRight size={20} />
                  </Button>
                  <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('Location clicked')}>
                    {searchOptions.location} <ChevronRight size={20} />
                  </Button>
                  <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('Budget clicked')}>
                    {searchOptions.budget} <ChevronRight size={20} />
                  </Button>
                  
                  <Button className="w-full bg-primary text-primary-foreground rounded-full h-12" onClick={() => console.log('Search Vendors:', searchOptions)}>Search Vendors</Button>
                </div>
              </div>
            </aside>

            <div className="md:col-span-2 lg:col-span-3 space-y-6">
                {/* Mobile Search */}
                 <div className="md:hidden space-y-4">
                    <h2 className="text-lg font-bold">Search vendor based on:</h2>
                    <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('All Categories clicked')}>
                            {searchOptions.category} <ChevronRight size={20} />
                        </Button>
                        <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('Location clicked')}>
                            {searchOptions.location} <ChevronRight size={20} />
                        </Button>
                        <Button variant="outline" className="w-full justify-between text-muted-foreground font-normal rounded-full" onClick={() => console.log('Budget clicked')}>
                            {searchOptions.budget} <ChevronRight size={20} />
                        </Button>
                        <Button className="w-full bg-primary text-primary-foreground rounded-full h-12" onClick={() => console.log('Search Vendors:', searchOptions)}>Search Vendors</Button>
                    </div>
                </div>

                {/* Browse Categories */}
                <div>
                  <h2 className="text-lg font-bold mb-4">Browse Categories</h2>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {categories.map((category) => (
                      <Link href={`/vendors/${category.slug}`} key={category.slug}>
                        <Card className="overflow-hidden rounded-lg relative aspect-square cursor-pointer hover:shadow-lg transition-shadow">
                          <Image src={category.image} alt={category.name} width={300} height={300} className="w-full h-full object-cover" data-ai-hint={category.hint}/>
                          <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center p-2 text-center">
                            {category.icon}
                            <h3 className="text-white font-semibold mt-2">{category.name}</h3>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
            </div>
        </div>
      </main>
      <div className="pb-20 md:pb-0">
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
            <div className="flex justify-around py-2">
              <Link href="/" className="flex flex-col items-center text-muted-foreground">
                <HomeIcon size={24} />
                <span className="text-xs mt-1">Home</span>
              </Link>
              <Link href="/vendors" className="flex flex-col items-center text-primary">
                <UsersIcon size={24} />
                <span className="text-xs mt-1">Vendors</span>
              </Link>
              <Link href="/store" className="flex flex-col items-center text-muted-foreground">
                <Store size={24} />
                <span className="text-xs mt-1">Store</span>
              </Link>
              <Link href="/checklist" className="flex flex-col items-center text-muted-foreground">
                <ListChecks size={24} />
                <span className="text-xs mt-1">Checklist</span>
              </Link>
              <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground">
                <HeartIcon size={24} />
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
