
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowLeft, ChevronDown, Filter, ArrowUpDown, Star, MapPin, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Header } from "@/components/Header";
import { Home as HomeIcon, Users, Store, Heart as HeartIcon, User } from 'lucide-react';
import { ChevronRight } from "lucide-react";


const deals = [
    {
        name: 'Diskon 20% Fotografi Pre-wedding',
        vendor: 'by Axioo Photography',
        originalPrice: 'IDR 10,000,000',
        discountedPrice: 'IDR 8,000,000',
        image: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=400&h=400&fit=crop',
        hint: 'prewedding couple photoshoot',
        save: '2jt',
        location: 'Jakarta, ID',
        bestPrice: true,
        category: 'Photography',
    },
    {
        name: 'Paket Catering untuk 100 Orang',
        vendor: 'by Adhika Catering',
        originalPrice: 'IDR 50,000,000',
        discountedPrice: 'IDR 45,000,000',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400&h=400&fit=crop',
        hint: 'wedding catering food',
        save: '5jt',
        location: 'Surabaya, ID',
        bestPrice: false,
        category: 'Catering',
    },
    {
        name: 'Sewa Gaun Pengantin + Makeup',
        vendor: 'by The Wedding Gown',
        originalPrice: 'IDR 15,000,000',
        discountedPrice: 'IDR 12,500,000',
        image: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=400&h=400&fit=crop',
        hint: 'wedding dress',
        save: '2.5jt',
        location: 'Bali, ID',
        bestPrice: true,
        category: 'Dress & Attire',
    },
];

const filterOptions = ['All', 'Photography', 'Catering', 'Venue', 'Dress & Attire'];

export default function DealsPage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [isFilterSheetOpen, setFilterSheetOpen] = useState(false);
    const [flexiReschedule, setFlexiReschedule] = useState(false);

    const filteredDeals = deals.filter(deal => {
        if (activeFilter === 'All') return true;
        return deal.category === activeFilter;
    });

    return (
        <div className="bg-background text-foreground min-h-screen relative font-sans">
            <Header />
            <div>
                 <header className="sticky top-0 z-10 bg-background flex justify-between items-center p-3 shadow-sm md:hidden">
                    <div className="flex items-center gap-2">
                        <Link href="/store">
                            <ArrowLeft className="cursor-pointer" />
                        </Link>
                        <h1 className="text-lg font-bold">Deals</h1>
                    </div>
                </header>

                <main className="space-y-4 md:pt-6">
                    <Carousel 
                        className="w-full"
                        opts={{ align: "center", loop: true }}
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
                                         <h2 className="text-foreground font-bold text-2xl md:text-3xl">Bride<span className="text-yellow-500">deals</span></h2>
                                         <p className="text-gray-700 text-md md:text-lg mt-1">Produk & Jasa Pernikahan Serba Untung!</p>
                                         <Button className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full text-xs md:text-sm">Cari Deals Sekarang!</Button>
                                      </div>
                                    </CardContent>
                                  </Card>
                                </div>
                            </Link>
                          </CarouselItem>
                      </CarouselContent>
                    </Carousel>
                    
                    
                    <Carousel
                      opts={{ align: "start", dragFree: true }}
                      className="w-full pt-4"
                    >
                      <CarouselContent>
                        {filterOptions.map((filter, index) => (
                          <CarouselItem key={filter} className={`basis-auto pl-1 ${index === 0 ? 'ml-4' : ''} ${index === filterOptions.length - 1 ? 'mr-4' : ''}`}>
                            <Button
                              variant={activeFilter === filter ? "default" : "outline"}
                              className={`rounded-full text-sm font-normal h-8 px-4 ${
                                activeFilter === filter
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-card text-foreground"
                              }`}
                              onClick={() => setActiveFilter(filter)}
                            >
                              {filter}
                            </Button>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                    

                    <div className="px-3 md:px-4 flex space-x-2">
                        <Sheet open={isFilterSheetOpen} onOpenChange={setFilterSheetOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="rounded-full bg-card text-foreground font-normal h-8">
                                    <Filter size={16} className="mr-1" /> Filter
                                </Button>
                            </SheetTrigger>
                             <SheetContent side="bottom" className="rounded-t-2xl flex flex-col h-[60vh] md:w-1/2 md:mx-auto md:h-auto">
                                <SheetHeader className="text-center relative py-4">
                                  <SheetTitle>Filters</SheetTitle>
                                </SheetHeader>
                                <div className="flex-grow space-y-4 px-4">
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-base">Location</Label>
                                        <div className="flex items-center text-muted-foreground">
                                            <span>All Cities</span>
                                            <ChevronRight size={20} />
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-base">Price</Label>
                                        <ChevronRight size={20} className="text-muted-foreground" />
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="flexi-reschedule" className="text-base">Only show vendors with Flexi Reschedule</Label>
                                        <Switch
                                            id="flexi-reschedule"
                                            checked={flexiReschedule}
                                            onCheckedChange={setFlexiReschedule}
                                        />
                                    </div>
                                </div>
                                <div className="px-4 py-4">
                                    <Button className="w-full bg-primary" onClick={() => setFilterSheetOpen(false)}>Apply Filters</Button>
                                </div>
                            </SheetContent>
                        </Sheet>

                        <Button variant="outline" className="rounded-full bg-card text-foreground font-normal h-8" onClick={() => console.log('Sort clicked')}>
                            <ArrowUpDown size={16} className="mr-1" /> Recommendation
                        </Button>
                    </div>

                    <div className="px-3 md:px-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredDeals.map((deal, index) => (
                            <Link href="#" key={index}>
                                <Card className="rounded-lg overflow-hidden shadow-md bg-card h-full">
                                <div className="relative">
                                    <Image src={deal.image} alt={deal.name} width={400} height={400} className="w-full object-cover aspect-[4/3]" data-ai-hint={deal.hint} />
                                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Save {deal.save}</div>
                                    {deal.bestPrice && (
                                        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center">
                                            <Star size={12} className="mr-1 fill-white" />
                                            Best Price
                                        </div>
                                    )}
                                </div>
                                <CardContent className="p-3 space-y-1">
                                    <div className="flex items-center text-xs text-muted-foreground">
                                        <MapPin size={12} className="mr-1" /> {deal.location}
                                    </div>
                                    <h3 className="text-md font-bold">{deal.name}</h3>
                                    <p className="text-xs text-muted-foreground truncate">{deal.vendor}</p>
                                    <p className="text-xs text-muted-foreground line-through">{deal.originalPrice}</p>
                                    <p className="text-lg font-bold text-foreground">{deal.discountedPrice}</p>
                                </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </main>

                <div className="pb-20 md:pb-0">
                    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
                        <div className="flex justify-around py-2">
                            <Link href="/" className="flex flex-col items-center text-muted-foreground">
                                <HomeIcon size={24} />
                                <span className="text-xs mt-1">Home</span>
                            </Link>
                            <Link href="/vendors" className="flex flex-col items-center text-muted-foreground">
                                <Users size={24} />
                                <span className="text-xs mt-1">Vendors</span>
                            </Link>
                            <Link href="/store" className="flex flex-col items-center text-primary">
                                <Store size={24} />
                                <span className="text-xs mt-1">Store</span>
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
        </div>
    );
}
