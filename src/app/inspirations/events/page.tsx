
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home as HomeIcon, Users, Store, Heart, User, Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Header } from '@/components/Header';

const tabs = [
    { name: 'Blog', href: '/inspirations/blog' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Events', href: '/inspirations/events' },
];

// Mock data for events
const events = [
    {
        slug: 'bridestory-market-2025',
        title: 'Bridestory Market 2025',
        date: '4 - 7 September 2025',
        location: 'ICE BSD Hall 3-3A',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=400&fit=crop',
        hint: 'wedding exhibition hall',
        description: 'Pameran pernikahan terbesar di Indonesia kembali hadir! Temukan lebih dari 500 vendor pernikahan terbaik dari berbagai kategori.'
    },
    {
        slug: 'wedding-expo-surabaya',
        title: 'Wedding Expo Surabaya',
        date: '12 - 14 Oktober 2025',
        location: 'Grand City Convention and Exhibition',
        image: 'https://images.unsplash.com/photo-1542119776-6819973229b4?q=80&w=600&h=400&fit=crop',
        hint: 'wedding expo',
        description: 'Jangan lewatkan pameran pernikahan terbesar di Surabaya. Dapatkan diskon eksklusif dan berbagai penawaran menarik lainnya.'
    },
    {
        slug: 'bali-wedding-fair',
        title: 'Bali Wedding Fair',
        date: '8 - 10 November 2025',
        location: 'Bali Nusa Dua Convention Center',
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=600&h=400&fit=crop',
        hint: 'bali wedding fair',
        description: 'Temukan inspirasi untuk pernikahan impianmu di Bali. Konsultasi langsung dengan vendor-vendor pernikahan ternama.'
    }
];

export default function EventsPage() {
    const [activeTab, setActiveTab] = useState('Events');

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

                <main className="space-y-6 py-6">
                    <div className="text-center px-4">
                        <h1 className="text-3xl font-bold md:text-4xl">Wedding Events</h1>
                        <p className="text-muted-foreground mt-2">Temukan pameran pernikahan dan acara menarik lainnya.</p>
                    </div>

                    <div className="p-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event, index) => (
                            <Card key={index} className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardContent className="p-0">
                                    <Image src={event.image} alt={event.title} width={600} height={400} className="w-full h-auto object-cover" data-ai-hint={event.hint} />
                                    <div className="p-4">
                                        <h3 className="text-xl font-bold">{event.title}</h3>
                                        <div className="flex items-center text-muted-foreground text-sm mt-2">
                                            <Calendar className="w-4 h-4 mr-2" />
                                            <span>{event.date}</span>
                                        </div>
                                        <div className="flex items-center text-muted-foreground text-sm mt-1">
                                            <MapPin className="w-4 h-4 mr-2" />
                                            <span>{event.location}</span>
                                        </div>
                                        <p className="text-muted-foreground mt-3 text-sm">{event.description}</p>
                                        <Link href={`/inspirations/events/${event.slug}`}>
                                          <Button variant="outline" className="w-full mt-4">Lihat Detail</Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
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
