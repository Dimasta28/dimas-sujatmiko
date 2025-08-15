
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ArrowLeft, ChevronDown, Search, Filter, ArrowUpDown, Star, MessageCircle, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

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
    },
];

export default function AllInclusivePackagePage() {
    const [activeFilter, setActiveFilter] = useState('All');

    return (
        <div className="bg-gray-50 text-gray-800 font-sans min-h-screen pb-20 relative">
            <header className="sticky top-0 z-10 bg-white flex justify-between items-center p-3 shadow-sm">
                <div className="flex items-center gap-2">
                    <Link href="/store">
                      <ArrowLeft />
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="p-0 h-auto">
                                <div className="flex flex-col items-start">
                                    <span className="text-xs text-gray-500">Category</span>
                                    <div className="flex items-center">
                                      <h1 className="text-lg font-bold">All Inclusive Package</h1>
                                      <ChevronDown className="h-4 w-4 ml-1" />
                                    </div>
                                </div>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>Venue</DropdownMenuItem>
                            <DropdownMenuItem>Catering</DropdownMenuItem>
                            <DropdownMenuItem>Decor</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <Search className="text-gray-600" />
            </header>

            <main className="space-y-4">
                <Carousel className="w-full">
                    <CarouselContent>
                        {featuredContent.map((content, index) => (
                            <CarouselItem key={index}>
                                <div className="p-2 pt-4">
                                    <Card className="overflow-hidden rounded-lg border-none shadow-none">
                                        <CardContent className="relative flex aspect-video items-center justify-center p-0">
                                            <Image
                                              src={content.image}
                                              alt={content.title}
                                              width={600}
                                              height={300}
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
                
                <div className="px-3 flex space-x-2">
                    {['All', 'Engagement Package', 'Wedding Package'].map(filter => (
                         <Button 
                            key={filter}
                            variant={activeFilter === filter ? 'default' : 'outline'}
                            className={`rounded-full text-sm font-normal h-8 px-4 ${activeFilter === filter ? 'bg-primary text-primary-foreground' : 'bg-white text-gray-700'}`}
                            onClick={() => setActiveFilter(filter)}
                         >
                            {filter}
                         </Button>
                    ))}
                </div>

                <div className="px-3 flex space-x-2">
                    <Button variant="outline" className="rounded-full bg-white text-gray-700 font-normal h-8">
                        <Filter size={16} className="mr-1" /> Filter
                    </Button>
                    <Button variant="outline" className="rounded-full bg-white text-gray-700 font-normal h-8">
                        <ArrowUpDown size={16} className="mr-1" /> Recommendation
                    </Button>
                </div>

                <div className="px-3 grid grid-cols-1 gap-4">
                    {packages.map((pkg, index) => (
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

            <div className="fixed bottom-24 right-4 z-20">
              <Button className="rounded-full w-14 h-14 bg-primary shadow-lg">
                <MessageCircle className="text-white w-7 h-7" />
              </Button>
            </div>
        </div>
    );
}
