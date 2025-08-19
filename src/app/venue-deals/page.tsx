
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { ArrowLeft, ChevronRight, Filter as FilterIcon, ArrowUpDown, Star, MapPin, Home as HomeIcon, Users, Store, Heart as HeartIcon, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Header } from "@/components/Header";
import Autoplay from "embla-carousel-autoplay";
import { useRouter } from "next/navigation";


const venueDeals = [
    {
        name: 'Diskon 15% Sewa Ballroom',
        vendor: 'by The Ritz-Carlton',
        originalPrice: 'IDR 250,000,000',
        discountedPrice: 'IDR 212,500,000',
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=400&h=400&fit=crop',
        hint: 'luxury hotel ballroom',
        save: '37.5jt',
        location: 'Jakarta, ID',
        bestPrice: true,
        category: 'Ballroom',
    },
    {
        name: 'Paket Intimate Garden Wedding',
        vendor: 'by Plataran Dharmawangsa',
        originalPrice: 'IDR 150,000,000',
        discountedPrice: 'IDR 135,000,000',
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop',
        hint: 'intimate garden wedding',
        save: '15jt',
        location: 'Jakarta, ID',
        bestPrice: false,
        category: 'Outdoor',
    },
    {
        name: 'Cashback 10jt untuk Beach Wedding',
        vendor: 'by Four Seasons Jimbaran',
        originalPrice: 'IDR 475,000,000',
        discountedPrice: 'IDR 465,000,000',
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop',
        hint: 'luxury beach wedding',
        save: '10jt',
        location: 'Bali, ID',
        bestPrice: true,
        category: 'Outdoor',
    },
];

const filterOptions = ['All', 'Ballroom', 'Outdoor', 'Restaurant', 'Intimate'];

export default function VenueDealsPage() {
    const router = useRouter();
    const [activeFilter, setActiveFilter] = useState('All');
    const [isFilterSheetOpen, setFilterSheetOpen] = useState(false);
    const [flexiReschedule, setFlexiReschedule] = useState(false);
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    );

    const filteredDeals = venueDeals.filter(deal => {
        if (activeFilter === 'All') return true;
        return deal.category === activeFilter;
    });
    
    const calculateDiscount = (original: string, discounted: string) => {
        const originalNum = parseFloat(original.replace(/[^0-9]/g, ''));
        const discountedNum = parseFloat(discounted.replace(/[^0-9]/g, ''));
        if (isNaN(originalNum) || isNaN(discountedNum) || originalNum === 0) return null;
        const discountPercentage = ((originalNum - discountedNum) / originalNum) * 100;
        return `${Math.round(discountPercentage)}%`;
    };


    return (
        <div className="bg-background text-foreground min-h-screen relative font-sans">
            <Header />
            <div>
                 <header className="sticky top-0 z-10 bg-background flex justify-between items-center p-3 shadow-sm md:hidden">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0">
                            <ArrowLeft className="cursor-pointer" />
                        </Button>
                        <h1 className="text-base font-bold">Venue Deals</h1>
                    </div>
                </header>

                <main className="space-y-4 pt-0 md:py-6">
                    <Carousel 
                        className="w-full"
                        opts={{ align: "center", loop: true }}
                        plugins={[plugin.current]}
                        onMouseEnter={plugin.current.stop}
                        onMouseLeave={plugin.current.reset}
                    >
                      <CarouselContent className="-ml-2 md:-ml-4">
                          <CarouselItem className="pl-2 md:pl-4">
                            <Link href="/store">
                                <div className="p-1">
                                  <Card className="overflow-hidden rounded-lg">
                                    <CardContent className="relative flex aspect-[2/1] md:aspect-[3/1] items-center justify-center p-0">
                                      <Image
                                        src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&h=350&fit=crop"
                                        alt="Venue Deals"
                                        width={800}
                                        height={350}
                                        className="w-full h-full object-cover"
                                        data-ai-hint="luxury ballroom wedding"
                                      />
                                    </CardContent>
                                  </Card>
                                </div>
                            </Link>
                          </CarouselItem>
                      </CarouselContent>
                    </Carousel>
                    
                    
                    <Carousel
                      opts={{ align: "start", dragFree: true }}
                      className="w-full"
                    >
                      <CarouselContent>
                        {filterOptions.map((filter, index) => (
                          <CarouselItem key={filter} className={`basis-auto pl-1 ${index === 0 ? 'ml-4' : ''} ${index === filterOptions.length - 1 ? 'mr-4' : ''}`}>
                            <Button
                              variant={activeFilter === filter ? "default" : "outline"}
                              className={`rounded-full text-xs font-normal h-8 px-3 ${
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
                    

                    <div className="hidden px-4 md:flex space-x-2">
                        <Sheet open={isFilterSheetOpen} onOpenChange={setFilterSheetOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="rounded-full bg-card text-foreground font-normal h-8 text-xs">
                                    <FilterIcon size={14} className="mr-1" /> Filter
                                </Button>
                            </SheetTrigger>
                             <SheetContent side="bottom" className="rounded-t-2xl flex flex-col h-[60vh] md:w-1/2 md:mx-auto md:h-auto">
                                <SheetHeader className="text-center relative py-4">
                                  <SheetTitle>Filters</SheetTitle>
                                </SheetHeader>
                                <div className="flex-grow space-y-4 px-4">
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-sm">Location</Label>
                                        <div className="flex items-center text-muted-foreground">
                                            <span className="text-sm">All Cities</span>
                                            <ChevronRight size={20} />
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center cursor-pointer">
                                        <Label className="text-sm">Price</Label>
                                        <ChevronRight size={20} className="text-muted-foreground" />
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="flexi-reschedule" className="text-sm">Only show vendors with Flexi Reschedule</Label>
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

                        <Button variant="outline" className="rounded-full bg-card text-foreground font-normal h-8 text-xs" onClick={() => console.log('Sort clicked')}>
                            <ArrowUpDown size={14} className="mr-1" /> Recommendation
                        </Button>
                    </div>

                    <div className="px-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredDeals.map((deal, index) => {
                             const discount = calculateDiscount(deal.originalPrice, deal.discountedPrice);
                             return (
                                <Link href="#" key={index}>
                                    <Card className="rounded-lg overflow-hidden shadow-md bg-card h-full flex flex-col">
                                    <div className="relative">
                                        <Image src={deal.image} alt={deal.name} width={400} height={400} className="w-full object-cover aspect-[4/3]" data-ai-hint={deal.hint} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-0 left-0 p-3 text-white">
                                            <h3 className="text-sm font-bold truncate">{deal.name}</h3>
                                            <div className="flex items-center text-[10px] text-white/90">
                                                <MapPin size={10} className="mr-1" /> {deal.location}
                                            </div>
                                        </div>
                                        {discount && <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Diskon {discount}</div>}
                                        {deal.bestPrice && (
                                            <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center">
                                                <Star size={12} className="mr-1 fill-white" />
                                                Best Price
                                            </div>
                                        )}
                                    </div>
                                    <CardContent className="p-3 space-y-1 flex-grow">
                                        <p className="text-xs text-muted-foreground truncate">{deal.vendor}</p>
                                        <p className="text-xs text-muted-foreground line-through">{deal.originalPrice}</p>
                                        <p className="text-base font-bold text-foreground">{deal.discountedPrice}</p>
                                    </CardContent>
                                    </Card>
                                </Link>
                             );
                        })}
                    </div>
                </main>

                <div className="fixed bottom-20 right-4 z-20 md:hidden">
                    <Button variant="default" className="rounded-full shadow-lg h-10 bg-primary">
                        <FilterIcon size={16} className="mr-2" />
                        Filter
                    </Button>
                </div>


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
