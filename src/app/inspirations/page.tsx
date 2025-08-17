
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
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Header } from '@/components/Header';
import Autoplay from "embla-carousel-autoplay";

const allArticles = [
    {
        slug: 'zetira-raul-prewedding',
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang di Rumah Makan Padang',
        date: 'Aug 13, 2025',
        views: '71 views',
        image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=600&h=400&fit=crop',
        hint: 'traditional prewedding photoshoot',
        description: 'Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat...',
    },
    {
        slug: 'calvin-revi-wedding',
        category: 'Real Weddings',
        title: 'Sebuah Panggung Cinta Bernuansa Maroon dari Sepasang Profesional Industri Pernikahan, Calvin dan Revi',
        date: 'Jul 30, 2025',
        views: '189 views',
        image: 'https://images.unsplash.com/photo-1542042161-d19331191071?q=80&w=600&h=400&fit=crop',
        hint: 'wedding stage maroon',
        description: 'Pernikahan Calvin dan Revi adalah perayaan cinta yang megah dengan nuansa maroon yang hangat dan romantis...',
    },
    {
        slug: 'balacuik-malapeh-bujang',
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang Calon Pengan...',
        date: 'Aug 08, 2025',
        views: '15 views',
        image: 'https://images.unsplash.com/photo-1522057313587-8452467b2a59?q=80&w=600&h=400&fit=crop',
        hint: 'wedding tradition',
        description: 'Menyelami keindahan tradisi Balacuik Malapeh Bujang, sebuah upacara adat yang penuh makna dan haru.',
    },
    {
        slug: 'narrel-tristan-prewedding',
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara yang...',
        date: 'Aug 06, 2025',
        views: '10 views',
        image: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=600&h=400&fit=crop',
        hint: 'couple prewedding',
        description: 'Konsep Nusantara menjadi pilihan Narrel & Tristan untuk mengabadikan momen cinta mereka sebelum pernikahan.',
    },
];

const tabs = [
    { name: 'Blog', href: '/inspirations/blog' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Events', href: '/inspirations/events' },
];

const filterOptions = ['All Articles', 'Real Weddings', 'Wedding Ideas', 'Pre-Weddings'];


export default function InspirationsPage() {
    const [activeTab, setActiveTab] = useState('Inspirations');
    const [activeFilter, setActiveFilter] = useState('All Articles');
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    );

    const filteredArticles = allArticles.filter(article => {
        if (activeFilter === 'All Articles') {
            return true;
        }
        return article.category === activeFilter;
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
                          className="w-full"
                          opts={{
                            align: "center",
                            loop: true,
                          }}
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
                                        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&h=350&fit=crop"
                                        alt="Bride Deals"
                                        width={800}
                                        height={350}
                                        className="w-full h-full object-cover"
                                        data-ai-hint="wedding deals promotion"
                                      />
                                    </CardContent>
                                  </Card>
                                </div>
                              </Link>
                            </CarouselItem>
                            <CarouselItem className="pl-2 md:pl-4">
                              <Link href="/inspirations/blog">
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
                                    </CardContent>
                                  </Card>
                                </div>
                              </Link>
                            </CarouselItem>
                            <CarouselItem className="pl-2 md:pl-4">
                              <Link href="/vendors">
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
                                    </CardContent>
                                  </Card>
                                </div>
                              </Link>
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

                    <div className="p-4 space-y-4 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                        {filteredArticles.map((article, index) => (
                            <Link key={index} href={`/inspirations/blog/${article.slug}`}>
                                <Card className="overflow-hidden rounded-lg shadow-sm cursor-pointer h-full">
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
                                        <div className="p-4 bg-card">
                                            <p className="text-sm text-muted-foreground">
                                                {article.description} <span className="text-primary font-semibold">Read More</span>
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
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
