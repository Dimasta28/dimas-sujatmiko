
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight, Heart, Minus, Plus, Share2, Star, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Header } from "@/components/Header";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";

// Mock data, in a real app this would come from an API
const packageData = {
    name: 'Bunga Rampai Menteng All in Package',
    vendor: 'by ELOIS Wedding&EventPlanner-PartyDesign',
    rating: 4.9,
    reviews: 120,
    images: [
        'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1511795409834-ef04bbd51725?q=80&w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1521133573892-e449261b3964?q=80&w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&h=600&fit=crop',
    ],
    hints: ['wedding venue', 'wedding reception', 'restaurant wedding', 'wedding decoration'],
    originalPrice: 'IDR 74,900,000',
    discountedPrice: 'IDR 71,155,000',
    pax: '30 Pax',
    overview: 'This all-in package at Bunga Rampai Menteng provides a complete solution for your intimate wedding celebration. Enjoy the elegant ambiance and exquisite cuisine in a classic setting.',
    details: [
        { title: 'Wedding Planner & Organizer', description: 'Full day service by 5 professional crew members.' },
        { title: 'Catering', description: 'Buffet for 30 pax with a selection of Indonesian finest dishes.' },
        { title: 'Decoration', description: 'Standard wedding decoration for the main stage and dining area.' },
        { title: 'Photography', description: '6 hours of photo coverage by 2 photographers.' },
    ],
    location: 'Bunga Rampai Menteng, Jakarta, Indonesia',
    terms: 'Booking must be confirmed 3 months in advance. Down payment of 50% is required. Cancellation policy applies.'
};

export default function PackageDetailPage() {
    const router = useRouter();

    return (
        <div className="bg-background text-foreground">
            <div className="hidden md:block">
              <Header />
            </div>
             <header className="sticky top-0 z-10 bg-background flex justify-between items-center p-3 shadow-sm md:hidden">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0">
                            <ArrowLeft className="cursor-pointer" />
                        </Button>
                        <h1 className="text-lg font-semibold truncate">{packageData.name}</h1>
                    </div>
                     <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                            <Share2 size={20} />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Heart size={20} />
                        </Button>
                    </div>
                </header>
            <div className="container mx-auto px-0 md:px-4 md:py-8">
                <div className="hidden md:flex items-center text-sm text-muted-foreground mb-4">
                    <Link href="/store" className="hover:text-primary">Store</Link>
                    <ChevronRight size={16} className="mx-1" />
                    <Link href="/store/all-inclusive" className="hover:text-primary">All Inclusive Package</Link>
                    <ChevronRight size={16} className="mx-1" />
                    <span className="text-foreground">{packageData.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2">
                        <Card className="overflow-hidden border-0 md:border md:rounded-lg">
                           <Carousel className="w-full">
                                <CarouselContent>
                                    {packageData.images.map((img, index) => (
                                    <CarouselItem key={index}>
                                        <Image
                                            src={img}
                                            alt={`${packageData.name} image ${index + 1}`}
                                            width={800}
                                            height={600}
                                            className="w-full h-auto object-cover aspect-[4/3]"
                                            data-ai-hint={packageData.hints[index]}
                                        />
                                    </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
                                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
                            </Carousel>
                        </Card>
                        
                        <div className="mt-6 px-4 md:px-0">
                             <h1 className="text-2xl md:text-3xl font-bold hidden md:block">{packageData.name}</h1>
                            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-2 text-sm text-muted-foreground">
                                <span>{packageData.vendor}</span>
                                <div className="flex items-center gap-1">
                                    <Star size={16} className="text-yellow-500 fill-current" />
                                    <span>{packageData.rating} ({packageData.reviews} reviews)</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <Tabs defaultValue="overview" className="w-full">
                                <div className="px-4 md:px-0">
                                    <TabsList className="grid w-full grid-cols-4 bg-muted">
                                        <TabsTrigger value="overview">Overview</TabsTrigger>
                                        <TabsTrigger value="detail">Detail</TabsTrigger>
                                        <TabsTrigger value="location">Lokasi</TabsTrigger>
                                        <TabsTrigger value="terms">Termin</TabsTrigger>
                                    </TabsList>
                                </div>
                                <TabsContent value="overview" className="mt-4 px-4 md:px-0 text-muted-foreground">
                                {packageData.overview}
                                </TabsContent>
                                <TabsContent value="detail" className="mt-4 px-4 md:px-0">
                                    <ul className="space-y-3">
                                        {packageData.details.map((item, index) => (
                                            <li key={index} className="flex">
                                                <span className="font-semibold w-1/3">{item.title}</span>
                                                <span className="text-muted-foreground w-2/3">{item.description}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </TabsContent>
                                <TabsContent value="location" className="mt-4 px-4 md:px-0 text-muted-foreground">
                                    {packageData.location}
                                </TabsContent>
                                <TabsContent value="terms" className="mt-4 px-4 md:px-0 text-muted-foreground">
                                    {packageData.terms}
                                </TabsContent>
                            </Tabs>
                        </div>

                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-1">
                        <div className="p-4 md:p-0">
                            <div className="hidden md:block">
                               <Card className="sticky top-24">
                                <CardHeader>
                                    <div className="flex justify-between items-center">
                                            <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-full">{packageData.pax}</span>
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="icon">
                                                    <Share2 size={18} />
                                                </Button>
                                                <Button variant="outline" size="icon">
                                                    <Heart size={18} />
                                                </Button>
                                            </div>
                                    </div>
                                    <div className="mt-4">
                                            <span className="text-sm text-muted-foreground line-through">{packageData.originalPrice}</span>
                                            <div className="flex justify-between items-center">
                                                <p className="text-2xl font-bold text-primary">{packageData.discountedPrice}</p>
                                                <div className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center">
                                                    <Star size={12} className="mr-1 fill-white" />
                                                    Best Price
                                                </div>
                                            </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <Separator />
                                    <Accordion type="single" collapsible className="w-full">
                                        <AccordionItem value="item-1">
                                            <AccordionTrigger>Wedding Points</AccordionTrigger>
                                            <AccordionContent>
                                            Earn points with this purchase to redeem for other wedding needs.
                                            </AccordionContent>
                                        </AccordionItem>
                                        <AccordionItem value="item-2">
                                            <AccordionTrigger>0% Installment</AccordionTrigger>
                                            <AccordionContent>
                                            Pay with 0% installments using selected credit cards.
                                            </AccordionContent>
                                        </AccordionItem>
                                        </Accordion>
                                        <Separator className="my-4" />
                                        <div className="flex justify-between items-center">
                                            <span className="font-semibold">Jumlah</span>
                                            <div className="flex items-center gap-2">
                                                <Button variant="outline" size="icon" className="w-8 h-8">
                                                    <Minus size={16} />
                                                </Button>
                                                <span className="font-bold w-8 text-center">1</span>
                                                <Button variant="outline" size="icon" className="w-8 h-8">
                                                    <Plus size={16} />
                                                </Button>
                                            </div>
                                        </div>
                                </CardContent>
                                <CardFooter className="flex flex-col gap-3">
                                    <Button variant="outline" className="w-full">Chat</Button>
                                    <Button className="w-full bg-primary">Pesan Sekarang</Button>
                                </CardFooter>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
             <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-4 flex gap-4">
                <Button variant="outline" className="w-1/2">Chat</Button>
                <Button className="w-1/2 bg-primary">Pesan Sekarang</Button>
            </div>
        </div>
    );
}
