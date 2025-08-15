
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Header } from '@/components/Header';

const allArticles = [
    {
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang di Rumah Makan Padang',
        date: 'Aug 13, 2025',
        views: '71 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'traditional prewedding photoshoot',
        description: 'Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat...',
    },
    {
        category: 'Real Weddings',
        title: 'Sebuah Panggung Cinta Bernuansa Maroon dari Sepasang Profesional Industri Pernikahan, Calvin dan Revi',
        date: 'Jul 30, 2025',
        views: '189 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'wedding stage maroon',
        description: 'Pernikahan Calvin dan Revi adalah perayaan cinta yang megah dengan nuansa maroon yang hangat dan romantis...',
    },
    {
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang Calon Pengan...',
        date: 'Aug 08, 2025',
        views: '15 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'wedding tradition',
        description: 'Menyelami keindahan tradisi Balacuik Malapeh Bujang, sebuah upacara adat yang penuh makna dan haru.',
    },
    {
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara yang...',
        date: 'Aug 06, 2025',
        views: '10 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'couple prewedding',
        description: 'Konsep Nusantara menjadi pilihan Narrel & Tristan untuk mengabadikan momen cinta mereka sebelum pernikahan.',
    },
];

const tabs = [
    { name: 'Blog', href: '/inspirations/blog' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Events', href: '#' },
];

const filterOptions = ['All Articles', 'Real Weddings', 'Wedding Ideas', 'Pre-Weddings'];


export default function InspirationsPage() {
    const [activeTab, setActiveTab] = useState('Inspirations');
    const [activeFilter, setActiveFilter] = useState('All Articles');

    const filteredArticles = allArticles.filter(article => {
        if (activeFilter === 'All Articles') {
            return true;
        }
        return article.category === activeFilter;
    });

    return (
        <div className="bg-gray-50 text-gray-800 font-sans min-h-screen">
            <Header />
            <div className="max-w-7xl mx-auto">
                <header className="sticky top-0 z-10 bg-white shadow-sm md:hidden">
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

                    <div className="p-4 space-y-4 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                        {filteredArticles.map((article, index) => (
                            <Card key={index} className="overflow-hidden rounded-lg shadow-sm">
                                <CardContent className="p-0">
                                    <div className="relative">
                                        <Image src={article.image} alt={article.title} width={600} height={400} className="w-full h-auto object-cover" data-ai-hint={article.hint}/>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                        <div className="absolute bottom-0 left-0 p-4 text-white">
                                            <p className="text-sm">{article.category}</p>
                                            <h2 className="text-xl font-bold">{article.title}</h2>
                                            <p className="text-xs mt-1">{article.date} | {article.views}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white">
                                        <p className="text-sm text-gray-600">
                                            {article.description} <Link href="#" className="text-primary font-semibold">Read More</Link>
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </main>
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
