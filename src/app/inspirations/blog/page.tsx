
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Search, ShoppingBag, Bell, MessageCircle, Home as HomeIcon, Users, Store, Heart, User, Filter as FilterIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const allArticles = [
    {
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang di Rumah Makan Padang',
        date: 'Aug 13, 2025',
        views: '71 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'traditional prewedding photoshoot',
        description: 'Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat...',
        featured: true,
    },
    {
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang Calon Pengan...',
        date: 'Aug 08, 2025',
        views: '15 views',
        image: 'https://placehold.co/300x200.png',
        hint: 'wedding tradition ceremony',
        description: 'Menyelami keindahan tradisi Balacuik Malapeh Bujang, sebuah upacara adat yang penuh makna dan haru.',
        featured: false,
    },
    {
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara yang...',
        date: 'Aug 06, 2025',
        views: '10 views',
        image: 'https://placehold.co/300x200.png',
        hint: 'couple prewedding nusantara',
        description: 'Konsep Nusantara menjadi pilihan Narrel & Tristan untuk mengabadikan momen cinta mereka sebelum pernikahan.',
        featured: false,
    },
     {
        category: 'Wedding Ideas',
        title: 'Top 10 Wedding Color Palettes for 2025',
        date: 'Aug 01, 2025',
        views: '120 views',
        image: 'https://placehold.co/300x200.png',
        hint: 'wedding color palette',
        description: 'Get inspired by the latest color trends for your wedding day. From earthy tones to vibrant hues.',
        featured: false,
    },
    {
        category: 'Real Weddings',
        title: 'A Modern Fairytale: Sarah & Tom\'s Downtown Wedding',
        date: 'Jul 28, 2025',
        views: '250 views',
        image: 'https://placehold.co/300x200.png',
        hint: 'modern city wedding',
        description: 'A beautiful blend of modern architecture and romantic details in the heart of the city.',
        featured: false,
    }
];

const tabs = [
    { name: 'Blog', href: '/inspirations/blog' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Events', href: '#' },
];

const filters = ['All Articles', 'Real Weddings', 'Wedding Ideas', 'Pre-Weddings'];

export default function BlogPage() {
    const [activeTab, setActiveTab] = useState('Blog');
    const [activeFilter, setActiveFilter] = useState('All Articles');

    const filteredArticles = allArticles.filter(article => {
        if (activeFilter === 'All Articles') {
            return true;
        }
        return article.category === activeFilter;
    });

    const featuredArticle = filteredArticles.find(a => a.featured);
    const otherArticles = filteredArticles.filter(a => !a.featured);

    return (
        <div className="bg-gray-50 text-gray-800 font-sans min-h-screen">
          <div className="max-w-7xl mx-auto">
            <header className="sticky top-0 z-10 bg-white shadow-sm">
                <div className="flex justify-between items-center p-2 md:px-4">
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
                </div>
                <div className="flex justify-around border-b">
                    {tabs.map(tab => (
                        <Link key={tab.name} href={tab.href} className="flex-grow">
                             <button
                                onClick={() => setActiveTab(tab.name)}
                                className={`w-full py-3 text-sm font-medium ${activeTab === tab.name ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                            >
                                {tab.name}
                            </button>
                        </Link>
                    ))}
                </div>
            </header>

            <main className="space-y-4 pt-4">
                 <Carousel
                  opts={{
                    align: "start",
                    dragFree: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent className="px-4">
                    {filters.map((filter) => (
                      <CarouselItem key={filter} className="basis-auto">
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

                <div className="p-4 space-y-4 md:grid md:grid-cols-3 md:gap-6">
                    {featuredArticle && (
                        <Card className="overflow-hidden rounded-lg shadow-sm md:col-span-3">
                            <CardContent className="p-0 md:flex">
                                <div className="relative md:w-2/3">
                                    <Image src={featuredArticle.image} alt={featuredArticle.title} width={800} height={450} className="w-full h-auto object-cover" data-ai-hint={featuredArticle.hint}/>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent md:bg-gradient-to-r"></div>
                                    <div className="absolute bottom-0 left-0 p-4 text-white">
                                        <p className="text-sm">{featuredArticle.category}</p>
                                        <h2 className="text-xl md:text-3xl font-bold">{featuredArticle.title}</h2>
                                        <p className="text-xs mt-1">{featuredArticle.date} | {featuredArticle.views}</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white md:w-1/3 md:flex md:items-center">
                                    <p className="text-sm text-gray-600">
                                        {featuredArticle.description} <Link href="#" className="text-primary font-semibold">Read More</Link>
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-4 md:col-span-3 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
                        {otherArticles.map((article, index) => (
                            <Card key={index} className="overflow-hidden rounded-lg shadow-sm">
                               <CardContent className="p-0 flex md:flex-col">
                                   <div className="w-1/3 md:w-full">
                                    <Image src={article.image} alt={article.title} width={300} height={200} className="object-cover h-full w-full aspect-video" data-ai-hint={article.hint}/>
                                   </div>
                                   <div className="p-3 w-2/3 bg-white md:w-full">
                                        <p className="text-xs text-gray-500">{article.category}</p>
                                        <h3 className="text-sm font-semibold leading-tight mt-1">{article.title}</h3>
                                        <p className="text-xs text-gray-400 mt-1">{article.date} | {article.views}</p>
                                   </div>
                               </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
          </div>
            <div className="fixed bottom-24 right-4 z-20 md:hidden">
                <Button variant="default" className="rounded-full shadow-lg h-10 bg-primary">
                    <FilterIcon size={16} className="mr-2" />
                    Filter
                </Button>
            </div>


            <div className="pb-20 md:pb-0">
                <nav className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden">
                    <div className="flex justify-around py-2">
                        <Link href="/" className="flex flex-col items-center text-gray-500">
                            <HomeIcon size={24} />
                            <span className="text-xs mt-1">Home</span>
                        </Link>
                        <Link href="/vendors" className="flex flex-col items-center text-gray-500">
                            <Users size={24} />
                            <span className="text-xs mt-1">Vendors</span>
                        </Link>
                        <Link href="/store" className="flex flex-col items-center text-gray-500">
                            <Store size={24} />
                            <span className="text-xs mt-1">Store</span>
                        </Link>
                        <Link href="/inspirations" className="flex flex-col items-center text-primary">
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
        </div>
    );
}
