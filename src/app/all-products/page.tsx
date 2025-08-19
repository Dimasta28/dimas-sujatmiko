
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


const allProducts = [
    { 
        name: 'All In Premium Package', 
        slug: 'all-in-premium-package',
        status: 'Active',
        vendor: 'by FIOR',
        originalPrice: 'IDR 350,000,000',
        price: 'IDR 332,500,000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        category: 'Wedding Package',
        hint: 'premium wedding package',
        save: '17.5jt',
        location: 'Jakarta, ID',
        pax: '500 pax',
        bestPrice: true,
    },
    { 
        name: 'Java Paragon Hotel', 
        slug: 'java-paragon-hotel',
        status: 'Active',
        vendor: 'by ELOIS Wedding',
        originalPrice: 'IDR 151,350,000',
        price: 'IDR 143,782,500', 
        image: 'https://images.unsplash.com/photo-1518199249738-6f71a2a41738?q=80&w=400&h=400&fit=crop',
        category: 'Venue',
        hint: 'hotel wedding package',
        save: '7.6jt',
        location: 'Surabaya, ID',
        pax: '300 pax',
        bestPrice: true,
    },
    { 
        name: 'Luxury Beach Wedding', 
        slug: 'luxury-beach-wedding',
        status: 'Draft',
        vendor: 'by Bali Signature',
        originalPrice: '',
        price: 'IDR 475,000,000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        category: 'Wedding Package',
        hint: 'luxury beach wedding',
        save: '25jt',
        location: 'Bali, ID',
        pax: '100 pax',
        bestPrice: false,
    },
    { 
        name: 'Garden Party Intimate', 
        slug: 'garden-party-intimate',
        status: 'Active',
        vendor: 'by Jakarta Wedding Co.',
        originalPrice: '',
        price: 'IDR 110,000,000', 
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        category: 'Wedding Package',
        hint: 'intimate garden wedding',
        save: '10jt',
        location: 'Jakarta, ID',
        pax: '50 pax',
        bestPrice: false,
    },
    { 
        name: 'Classic Ballroom Grand', 
        slug: 'classic-ballroom-grand',
        status: 'Archived',
        vendor: 'by Bandung Royal Wedding',
        originalPrice: '',
        price: 'IDR 235,000,000', 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=400&h=400&fit=crop', 
        category: 'Venue',
        hint: 'grand ballroom wedding',
        save: '15jt',
        location: 'Bandung, ID',
        pax: '800 pax',
        bestPrice: false,
    },
     {
        name: 'Bunga Rampai Menteng Package',
        vendor: 'by ELOIS Wedding',
        originalPrice: 'IDR 74,900,000',
        price: 'IDR 71,155,000',
        image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=400&h=400&fit=crop',
        hint: 'modern restaurant wedding',
        save: '3.7jt',
        location: 'Jakarta, ID',
        pax: '30 pax',
        bestPrice: true,
        category: 'Wedding Package',
        slug: 'bunga-rampai-menteng'
    },
    {
        name: 'Barn Event Hire Surabaya Package',
        vendor: 'by ELOIS Wedding',
        originalPrice: '',
        price: 'Ask for price',
        image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=400&h=400&fit=crop',
        hint: 'rustic outdoor wedding',
        save: '6.2jt',
        location: 'Surabaya, ID',
        pax: 'N/A',
        bestPrice: true,
        category: 'Wedding Package',
        slug: 'barn-event-hire'
    },
    {
        name: 'Romantic Engagement at The Beach',
        vendor: 'by Bali Event Planners',
        originalPrice: 'IDR 25,000,000',
        price: 'IDR 22,500,000',
        image: 'https://images.unsplash.com/photo-1542742582-419a7c469b43?q=80&w=400&h=400&fit=crop',
        hint: 'beach engagement',
        save: '2.5jt',
        location: 'Bali, ID',
        pax: '2 pax',
        bestPrice: false,
        category: 'Engagement Package',
        slug: 'romantic-engagement'
    },
];

const filterOptions = ['All', 'Wedding Package', 'Engagement Package', 'Venue', 'Photography', 'Catering'];

const categories = [
    { name: 'Bride Exclusive Offer', icon: <span className="font-bold text-lg">b</span> },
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


export default function AllProductsPage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All Products');
    const [isCategorySheetOpen, setCategorySheetOpen] = useState(false);
    const [isFilterSheetOpen, setFilterSheetOpen] = useState(false);
    const [flexiReschedule, setFlexiReschedule] = useState(false);

    const filteredPackages = allProducts.filter(pkg => {
        if (activeFilter === 'All') return true;
        return pkg.category === activeFilter;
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
                        <div className="flex flex-col items-start">
                            <span className="text-xs text-muted-foreground">Category</span>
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
                                                <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center">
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

                <main className="space-y-4 md:pt-6">
                    <Carousel 
                        className="w-full"
                        opts={{
                          align: "center",
                          loop: true,
                        }}
                    >
                      <CarouselContent className="-ml-2 md:-ml-4">
                          <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                            <div className="p-1">
                              <Card className="overflow-hidden rounded-lg">
                                <CardContent className="relative flex aspect-[2/1] md:aspect-[3/1] items-center justify-center p-0">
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
                          </CarouselItem>
                          <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                            <div className="p-1">
                              <Card className="overflow-hidden rounded-lg">
                                <CardContent className="relative flex aspect-[2/1] md:aspect-[3/1] items-center justify-center p-0">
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
                          </CarouselItem>
                          <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                            <div className="p-1">
                              <Card className="overflow-hidden rounded-lg">
                                <CardContent className="relative flex aspect-[2/1] md:aspect-[3/1] items-center justify-center p-0">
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
                          </CarouselItem>
                      </CarouselContent>
                      <CarouselPrevious className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
                      <CarouselNext className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
                    </Carousel>
                    
                    
                       <Carousel
                        opts={{
                          align: "start",
                          dragFree: true,
                        }}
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
                                        <Label className="text-base">Guests</Label>
                                        <ChevronRight size={20} className="text-muted-foreground" />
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

                    <div className="px-3 md:px-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {filteredPackages.map((pkg, index) => (
                            <Link href={`/store/package-detail?package=${pkg.slug}`} key={index}>
                                <Card className="rounded-lg overflow-hidden shadow-md bg-card h-full">
                                <div className="relative">
                                    <Image src={pkg.image} alt={pkg.name} width={400} height={400} className="w-full object-cover aspect-[4/3]" data-ai-hint={pkg.hint} />
                                    {pkg.save && <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Save {pkg.save}</div>}
                                    {pkg.bestPrice && (
                                        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center">
                                            <Star size={12} className="mr-1 fill-white" />
                                            Best Price
                                        </div>
                                    )}
                                </div>
                                <CardContent className="p-3 space-y-1">
                                    <div className="flex items-center text-xs text-muted-foreground">
                                        <MapPin size={12} className="mr-1" /> {pkg.location}
                                    </div>
                                    <h3 className="text-md font-bold">{pkg.name}</h3>
                                    <p className="text-xs text-muted-foreground truncate">{pkg.vendor}</p>
                                    {pkg.originalPrice && <p className="text-xs text-muted-foreground line-through">{pkg.originalPrice}</p>}
                                    {pkg.price && <p className="text-lg font-bold text-foreground">{pkg.price}</p>}
                                    {pkg.pax && (
                                        <div className="pt-2">
                                        <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full">{pkg.pax}</span>
                                        </div>
                                    )}
                                </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
