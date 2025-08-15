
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
import { ArrowLeft, ChevronDown, Filter, ArrowUpDown, Star, MapPin, X, Heart, Utensils, Camera, Gift, Tv, Users, Mic, Film, Plane, Sparkles, Gem, Briefcase, Brush, ListChecks, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Header } from "@/components/Header";


const featuredContent = [
    { title: 'Trend, Inspirasi, & Tips Pernikahan', subtitle: 'Hanya di The Bridestory Blog', image: 'https://placehold.co/600x300.png', hint: 'wedding inspiration' },
    { title: 'Belanja Produk Pernikahan', subtitle: 'Diskon hingga Jutaan Rupiah', image: 'https://placehold.co/600x300.png', hint: 'wedding shopping' },
];

const packages = [
    {
        name: 'Bunga Rampai Menteng All in Package',
        vendor: 'by ELOIS Wedding&EventPlanner-PartyDesign - Wedding Package',
        originalPrice: 'IDR 74,900,000',
        discountedPrice: 'IDR 71,155,000',
        image: 'https://placehold.co/400x400.png',
        hint: 'modern restaurant wedding',
        save: '3.7jt',
        location: 'Jakarta, ID',
        pax: '30 pax',
        bestPrice: true,
        type: 'Wedding Package',
    },
    {
        name: 'Barn Event Hire Surabaya All in Package',
        vendor: 'by ELOIS Wedding&EventPlanner-PartyDesign - Wedding Package',
        originalPrice: '',
        discountedPrice: '',
        image: 'https://placehold.co/400x400.png',
        hint: 'rustic outdoor wedding',
        save: '6.2jt',
        location: 'Surabaya, ID',
        pax: '',
        bestPrice: true,
        type: 'Wedding Package',
    },
    {
        name: 'Romantic Engagement at The Beach',
        vendor: 'by Bali Event Planners - Engagement Package',
        originalPrice: 'IDR 25,000,000',
        discountedPrice: 'IDR 22,500,000',
        image: 'https://placehold.co/400x400.png',
        hint: 'beach engagement',
        save: '2.5jt',
        location: 'Bali, ID',
        pax: '2 pax',
        bestPrice: false,
        type: 'Engagement Package',
    },
];

const filterOptions = ['All', 'Wedding Package', 'Engagement Package', 'Honeymoon', 'Photoshoot'];

const categories = [
    { name: 'Bridestory Exclusive Offer', icon: <span className="font-bold text-lg">b</span> },
    { name: 'Wedding Accessories', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5"/><path d="M18.3 12a.3.3 0 0 1-.3-.3V7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v4.7a.3.3 0 0 1-.3.3.3.3 0 0 1-.3-.3V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4.7a.3.3 0 0 1-.3.3Z"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m12 12 1 3 2-2.5-2-2.5-2 2.5 2 2.5Z"/></svg> },
    { name: 'Favor & Gifts', icon: <Gift size={24} /> },
    { name: 'Dress & Attire', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v5c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4V3"/><path d="M12 12s-4-2-4-8"/><path d="M12 12s4-2 4-8"/><path d="M4 21h16"/><path d="m12 12-1.5 9h3L12 12Z"/></svg> },
    { name: 'Bridal', icon: <Heart size={24} /> },
    { name: 'Online Services', icon: <Tv size={24} /> },
    { name: 'Men\'s Formal Wear', icon: <Users size={24} /> },
    { name: 'Wedding Planning', icon: <ListChecks size={24} /> },
    { name: 'Hair & Makeup', icon: <Brush size={24} /> },
    { name: 'Photography', icon: <Camera size={24} /> },
    { name: 'Decoration & Lighting', icon: <Sparkles size={24} /> },
    { name: 'Entertainment', icon: <Mic size={24} /> },
    { name: 'Videography', icon: <Film size={24} /> },
    { name: 'Food & Beverage', icon: <Utensils size={24} /> },
    { name: 'Invitations', icon: <Briefcase size={24} /> },
    { name: 'Venue', icon: <Briefcase size={24} /> },
    { name: 'Men Accessories', icon: <Gem size={24} /> },
    { name: 'Jewelry', icon: <Gem size={24} /> },
    { name: 'Event Rentals', icon: <Briefcase size={24} /> },
    { name: 'Honeymoon', icon: <Plane size={24} /> },
];


export default function AllInclusivePackagePage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All Inclusive Package');
    const [isCategorySheetOpen, setCategorySheetOpen] = useState(false);
    const [isFilterSheetOpen, setFilterSheetOpen] = useState(false);
    const [flexiReschedule, setFlexiReschedule] = useState(false);

    const filteredPackages = packages.filter(pkg => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Wedding Package' && pkg.type === 'Wedding Package') return true;
        if (activeFilter === 'Engagement Package' && pkg.type === 'Engagement Package') return true;
        return false;
    });

    return (
        <div className="bg-gray-50 text-gray-800 font-sans min-h-screen relative">
            <Header />
            <div>
                 <header className="sticky top-0 z-10 bg-white flex justify-between items-center p-3 shadow-sm md:hidden">
                    <div className="flex items-center gap-2">
                        <Link href="/store">
                            <ArrowLeft className="cursor-pointer" />
                        </Link>
                        <div className="flex flex-col items-start">
                            <span className="text-xs text-gray-500">Category</span>
                            <Sheet open={isCategorySheetOpen} onOpenChange={setCategorySheetOpen}>
                                <SheetTrigger asChild>
                                    <div className="flex items-center cursor-pointer">
                                      <h1 className="text-lg font-bold">{selectedCategory}</h1>
                                      <ChevronDown className="h-4 w-4 ml-1" />
                                    </div>
                                </SheetTrigger>
                                <SheetContent side="bottom" className="rounded-t-2xl h-auto md:w-1/2 md:mx-auto md:h-auto">
                                    <SheetHeader className="text-left">
                                        <SheetTitle className="text-center">Select Category</SheetTitle>
                                    </SheetHeader>
                                    <div className="grid grid-cols-4 gap-4 py-4 text-center">
                                        {categories.map((category) => (
                                            <div key={category.name} className="flex flex-col items-center cursor-pointer" onClick={() => { setSelectedCategory(category.name); setCategorySheetOpen(false); }}>
                                                <div className="w-14 h-14 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center">
                                                    {category.icon}
                                                </div>
                                                <span className="text-xs mt-2">{category.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </header>

                <main className="space-y-4">
                    <div className="hidden md:block py-6">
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
                    <Carousel className="w-full md:hidden">
                        <CarouselContent>
                            {featuredContent.map((content, index) => (
                                <CarouselItem key={index}>
                                    <div className="p-2 pt-4 md:px-4">
                                        <Card className="overflow-hidden rounded-lg border-none shadow-none">
                                            <CardContent className="relative flex aspect-video items-center justify-center p-0">
                                                <Image
                                                  src={content.image}
                                                  alt={content.title}
                                                  width={1200}
                                                  height={600}
                                                  className="w-full h-full object-cover rounded-lg"
                                                  data-ai-hint={content.hint}
                                                />
                                                <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-start justify-end p-4 rounded-lg">
                                                    <p className="text-white text-xs">{content.subtitle}</p>
                                                    <h3 className="text-white font-bold text-lg">{content.title}</h3>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                    
                    
                       <Carousel
                        opts={{
                          align: "start",
                          dragFree: true,
                        }}
                        className="w-full"
                      >
                        <CarouselContent>
                          {filterOptions.map((filter, index) => (
                            <CarouselItem key={filter} className={`basis-auto pl-1 ${index === 0 ? 'ml-4' : ''} ${index === filterOptions.length - 1 ? 'mr-4' : ''}`}>
                              <Button
                                variant={activeFilter === filter ? "default" : "outline"}
                                className={`rounded-full text-sm font-normal h-8 px-4 ${
                                  activeFilter === filter
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-white text-gray-700"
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
                                <Button variant="outline" className="rounded-full bg-white text-gray-700 font-normal h-8">
                                    <Filter size={16} className="mr-1" /> Filter
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="bottom" className="rounded-t-2xl flex flex-col h-[60vh] md:w-1/2 md:mx-auto md:h-auto">
                                <SheetHeader className="text-left relative py-4">
                                   <div className="flex justify-center items-center relative">
                                    <SheetTitle className="sr-only">Filters</SheetTitle>
                                    <h3 className="text-lg font-semibold">Filters</h3>
                                   </div>
                                   <Button variant="ghost" onClick={() => setFilterSheetOpen(false)} className="absolute top-2 right-2 px-2 py-1 h-auto">
                                    <X size={20} />
                                   </Button>
                                </SheetHeader>
                                <div className="flex-grow space-y-4 px-4">
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-base">Location</Label>
                                        <div className="flex items-center text-gray-500">
                                            <span>All Cities</span>
                                            <ChevronRight size={20} />
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-base">Guests</Label>
                                        <ChevronRight size={20} className="text-gray-500" />
                                    </div>
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-base">Price</Label>
                                        <ChevronRight size={20} className="text-gray-500" />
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

                        <Button variant="outline" className="rounded-full bg-white text-gray-700 font-normal h-8" onClick={() => console.log('Sort clicked')}>
                            <ArrowUpDown size={16} className="mr-1" /> Recommendation
                        </Button>
                    </div>

                    <div className="px-3 md:px-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredPackages.map((pkg, index) => (
                            <Card key={index} className="rounded-lg overflow-hidden shadow-md bg-white">
                               <div className="relative">
                                 <Image src={pkg.image} alt={pkg.name} width={400} height={400} className="w-full object-cover aspect-[4/3]" data-ai-hint={pkg.hint} />
                                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Save {pkg.save}</div>
                                  {pkg.bestPrice && (
                                    <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center">
                                        <Star size={12} className="mr-1 fill-white" />
                                        Best Price
                                    </div>
                                  )}
                               </div>
                               <CardContent className="p-3 space-y-1">
                                   <div className="flex items-center text-xs text-gray-500">
                                       <MapPin size={12} className="mr-1" /> {pkg.location}
                                   </div>
                                   <h3 className="text-md font-bold">{pkg.name}</h3>
                                   <p className="text-xs text-gray-500 truncate">{pkg.vendor}</p>
                                   {pkg.originalPrice && <p className="text-xs text-gray-400 line-through">{pkg.originalPrice}</p>}
                                   {pkg.discountedPrice && <p className="text-lg font-bold text-gray-800">{pkg.discountedPrice}</p>}
                                   {pkg.pax && (
                                     <div className="pt-2">
                                       <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">{pkg.pax}</span>
                                     </div>
                                   )}
                               </CardContent>
                            </Card>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
