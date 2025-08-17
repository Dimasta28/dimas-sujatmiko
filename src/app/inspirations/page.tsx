
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Home as HomeIcon, Users, Store, Heart, User, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Header } from '@/components/Header';
import Autoplay from "embla-carousel-autoplay";

const allInspirations = [
    {
        slug: 'zetira-raul-prewedding',
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang',
        views: '1.1M',
        image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=600&h=800&fit=crop',
        hint: 'traditional prewedding photoshoot',
    },
    {
        slug: 'modern-minimalist-prewedding',
        category: 'Pre-Weddings',
        title: 'Modern Minimalist Pre-wedding on Stairs',
        views: '1.5M',
        image: 'https://images.unsplash.com/photo-1611062194380-381b1a7f7b76?q=80&w=600&h=900&fit=crop',
        hint: 'minimalist prewedding',
    },
    {
        slug: 'always-forever-love',
        category: 'Wedding Ideas',
        title: 'Always & Forever',
        views: '820k',
        image: 'https://images.unsplash.com/photo-1599351432838-348b6f5d8833?q=80&w=600&h=750&fit=crop',
        hint: 'wedding rings hands',
    },
    {
        slug: 'christian-wedding-ceremony',
        category: 'Real Weddings',
        title: 'Christian Wedding Ceremony',
        views: '345k',
        image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=600&h=400&fit=crop',
        hint: 'christian wedding',
    },
    {
        slug: 'romantic-outdoor-reception',
        category: 'Venues',
        title: 'Romantic Outdoor Reception with Fairy Lights',
        views: '225k',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=800&fit=crop',
        hint: 'outdoor wedding reception',
    },
    {
        slug: 'grand-ballroom-reception',
        category: 'Venues',
        title: 'Grand Ballroom Reception with Crystal Chandeliers',
        views: '573k',
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=750&fit=crop',
        hint: 'luxury ballroom wedding',
    },
     {
        slug: 'family-portrait-session',
        category: 'Real Weddings',
        title: 'Elegant Family Portrait Session',
        views: '112k',
        image: 'https://images.unsplash.com/photo-1588724933785-3d989d38a35f?q=80&w=600&h=900&fit=crop',
        hint: 'wedding family photo',
    },
    {
        slug: 'simple-floral-backdrop',
        category: 'Decorations',
        title: 'Simple and Elegant Floral Backdrop',
        views: '70.5k',
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=600&h=800&fit=crop',
        hint: 'wedding floral backdrop',
    },
    {
        slug: 'modern-bride-and-groom',
        category: 'Wedding Ideas',
        title: 'Modern Bride and Groom Style',
        views: '431k',
        image: 'https://images.unsplash.com/photo-1595274135217-095a563b784e?q=80&w=600&h=900&fit=crop',
        hint: 'modern wedding couple',
    },
    {
        slug: 'black-and-white-wedding',
        category: 'Photography',
        title: 'This Kind of Wedding',
        views: '98k',
        image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=700&fit=crop',
        hint: 'black and white wedding photo',
    },
    {
        slug: 'lantern-release-ceremony',
        category: 'Wedding Ideas',
        title: 'Magical Lantern Release Ceremony',
        views: '315k',
        image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=600&h=800&fit=crop',
        hint: 'wedding lantern release',
    },
    {
        slug: 'blush-pink-wedding-theme',
        category: 'Decorations',
        title: 'Blush Pink Wedding Theme',
        views: '188k',
        image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=600&h=700&fit=crop',
        hint: 'pink wedding theme',
    },
];

const tabs = [
    { name: 'Blog', href: '/inspirations/blog' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Events', href: '/inspirations/events' },
];

const filterOptions = ['All', 'For You', 'Real Weddings', 'Wedding Ideas', 'Pre-Weddings', 'Decorations', 'Venues'];


export default function InspirationsPage() {
    const [activeTab, setActiveTab] = useState('Inspirations');
    const [activeFilter, setActiveFilter] = useState('All');
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    );

    const filteredInspirations = allInspirations.filter(inspiration => {
        if (activeFilter === 'All' || activeFilter === 'For You') {
            return true;
        }
        return inspiration.category === activeFilter;
    });

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
            <div>
                <header className="sticky top-0 z-10 bg-background shadow-sm md:hidden">
                    <div className="flex justify-around border-b">
                        {tabs.map(tab => (
                            <Link key={tab.name} href={tab.href} className="flex-grow">
                                <button
                                    onClick={() => setActiveTab(tab.name)}
                                    className={`w-full py-3 text-sm font-medium ${activeTab === tab.name ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
                                >
                                    {tab.name}
                                </button>
                            </Link>
                        ))}
                    </div>
                </header>

                <main className="space-y-6 pt-2 md:py-6">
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

                    <div className="px-4">
                        <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                            {filteredInspirations.map((inspiration, index) => (
                                <Link key={index} href={`/inspirations/blog/${inspiration.slug}`} className="block break-inside-avoid">
                                    <Card className="overflow-hidden rounded-lg shadow-sm cursor-pointer h-full relative group">
                                        <Image 
                                            src={inspiration.image} 
                                            alt={inspiration.title} 
                                            width={600}
                                            height={800}
                                            className="w-full h-auto object-cover" 
                                            data-ai-hint={inspiration.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-0 left-0 p-3 text-white">
                                            <h3 className="font-semibold text-sm drop-shadow-md">{inspiration.title}</h3>
                                            <div className="flex items-center text-xs opacity-80 mt-1">
                                                <Eye size={14} className="mr-1" />
                                                <span>{inspiration.views}</span>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </main>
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
                        <Link href="/store" className="flex flex-col items-center text-muted-foreground">
                            <Store size={24} />
                            <span className="text-xs mt-1">Store</span>
                        </Link>
                        <Link href="/inspirations" className="flex flex-col items-center text-primary">
                            <Heart size={24} />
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
