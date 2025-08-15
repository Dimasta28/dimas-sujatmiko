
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
import { Home as HomeIcon, Users, Store, Heart, User, Filter as FilterIcon } from 'lucide-react';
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
        image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=600&h=400&fit=crop',
        hint: 'traditional prewedding photoshoot',
        description: 'Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat...',
        featured: true,
    },
    {
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang Calon Pengan...',
        date: 'Aug 08, 2025',
        views: '15 views',
        image: 'https://images.unsplash.com/photo-1522057313587-8452467b2a59?q=80&w=300&h=200&fit=crop',
        hint: 'wedding tradition ceremony',
        description: 'Menyelami keindahan tradisi Balacuik Malapeh Bujang, sebuah upacara adat yang penuh makna dan haru.',
        featured: false,
    },
    {
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara yang...',
        date: 'Aug 06, 2025',
        views: '10 views',
        image: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=300&h=200&fit=crop',
        hint: 'couple prewedding nusantara',
        description: 'Konsep Nusantara menjadi pilihan Narrel & Tristan untuk mengabadikan momen cinta mereka sebelum pernikahan.',
        featured: false,
    },
     {
        category: 'Wedding Ideas',
        title: 'Top 10 Wedding Color Palettes for 2025',
        date: 'Aug 01, 2025',
        views: '120 views',
        image: 'https://images.unsplash.com/photo-1587823521362-e6133d45541e?q=80&w=300&h=200&fit=crop',
        hint: 'wedding color palette',
        description: 'Get inspired by the latest color trends for your wedding day. From earthy tones to vibrant hues.',
        featured: false,
    },
    {
        category: 'Real Weddings',
        title: 'A Modern Fairytale: Sarah & Tom\'s Downtown Wedding',
        date: 'Jul 28, 2025',
        views: '250 views',
        image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=300&h=200&fit=crop',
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

            <main className="space-y-4 pt-4 md:pt-6">
                 <Carousel 
                      className="w-full"
                      opts={{
                        align: "center",
                        loop: true,
                      }}
                  >
                    <CarouselContent className="-ml-2 md:-ml-4">
                        <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                           <Link href="/store">
                              <div className="p-1">
                                <Card className="overflow-hidden rounded-lg">
                                  <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
                                    <Image
                                      src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&h=350&fit=crop"
                                      alt="Bride Deals"
                                      width={800}
                                      height={350}
                                      className="w-full h-full object-cover"
                                      data-ai-hint="wedding deals promotion"
                                    />
                                     <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col items-start justify-center p-6">
                                       <h2 className="text-gray-800 font-bold text-2xl md:text-3xl">Bride<span className="text-yellow-500">deals</span></h2>
                                       <p className="text-gray-700 text-md md:text-lg mt-1">Produk & Jasa Pernikahan Serba Untung!</p>
                                       <Button className="mt-4 bg-yellow-400 text-black hover:bg-yellow-500 rounded-full text-xs md:text-sm">Cari Deals Sekarang!</Button>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>
                           </Link>
                        </CarouselItem>
                        <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                           <Link href="/inspirations/blog">
                              <div className="p-1">
                                <Card className="overflow-hidden rounded-lg">
                                  <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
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
                            </Link>
                        </CarouselItem>
                        <CarouselItem className="pl-2 md:pl-4 md:basis-auto">
                            <Link href="/vendors">
                              <div className="p-1">
                                <Card className="overflow-hidden rounded-lg">
                                  <CardContent className="relative flex aspect-video md:aspect-[16/7] items-center justify-center p-0">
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
                    {filters.map((filter, index) => (
                      <CarouselItem key={filter} className={`basis-auto pl-1 ${index === 0 ? 'ml-4' : ''} ${index === filters.length - 1 ? 'mr-4' : ''}`}>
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
                                <div className="p-4 bg-card md:w-1/3 md:flex md:items-center">
                                    <p className="text-sm text-muted-foreground">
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
                                   <div className="p-3 w-2/3 bg-card md:w-full">
                                        <p className="text-xs text-muted-foreground">{article.category}</p>
                                        <h3 className="text-sm font-semibold leading-tight mt-1">{article.title}</h3>
                                        <p className="text-xs text-muted-foreground mt-1">{article.date} | {article.views}</p>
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
