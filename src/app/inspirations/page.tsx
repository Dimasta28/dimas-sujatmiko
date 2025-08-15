
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, ShoppingBag, Bell, MessageCircle, Home as HomeIcon, Users, Store, Heart, User, Filter, MessageSquareQuestion } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const articles = [
    {
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang di Rumah Makan Padang',
        date: 'Aug 13, 2025',
        views: '71 views',
        image: 'https://placehold.co/600x400.png',
        hint: 'traditional prewedding photoshoot',
        description: 'Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat...',
        isFeatured: true,
    },
    {
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang Calon Pengan...',
        date: 'Aug 08, 2025',
        views: '15 views',
        image: 'https://placehold.co/200x200.png',
        hint: 'wedding tradition',
        isFeatured: false,
    },
    {
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara yang...',
        date: 'Aug 06, 2025',
        views: '10 views',
        image: 'https://placehold.co/200x200.png',
        hint: 'couple prewedding',
        isFeatured: false,
    },
];

export default function InspirationsPage() {
    const [activeTab, setActiveTab] = useState('Inspirations');
    const [activeFilter, setActiveFilter] = useState('All Articles');

    return (
        <div className="bg-gray-50 text-gray-800 font-sans min-h-screen pb-20 relative">
            <header className="sticky top-0 z-10 bg-white shadow-sm">
                <div className="flex justify-between items-center p-2">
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
                    {['Blog', 'Inspirations', 'Events'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-3 text-sm font-medium ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </header>

            <main className="p-4 space-y-4">
                <div className="flex space-x-2">
                    {['All Articles', 'Real Weddings'].map(filter => (
                        <Button
                            key={filter}
                            variant={activeFilter === filter ? 'default' : 'outline'}
                            className="rounded-full h-8"
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </Button>
                    ))}
                </div>

                {articles.map((article, index) => {
                    if (article.isFeatured) {
                        return (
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
                        );
                    }
                    return (
                        <Card key={index} className="overflow-hidden rounded-lg shadow-sm">
                            <CardContent className="flex p-0">
                                <div className="w-1/3">
                                  <Image src={article.image} alt={article.title} width={200} height={200} className="w-full h-full object-cover" data-ai-hint={article.hint}/>
                                </div>
                                <div className="w-2/3 p-3 bg-white">
                                    <p className="text-xs text-gray-500">{article.category}</p>
                                    <h3 className="font-semibold leading-tight mt-1">{article.title}</h3>
                                    <p className="text-xs text-gray-400 mt-2">{article.date} | {article.views}</p>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </main>

            <div className="fixed bottom-20 right-4 z-20 flex flex-col items-center space-y-3">
                 <Button className="rounded-full w-12 h-12 bg-white text-primary shadow-lg p-0">
                    <MessageSquareQuestion size={24} />
                 </Button>
                 <Button className="rounded-full bg-primary shadow-lg pl-5 pr-6 h-11">
                    <Filter size={20} className="mr-2" />
                    Filter
                 </Button>
            </div>


            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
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
    );
}
