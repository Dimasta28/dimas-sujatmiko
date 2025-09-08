
'use client';
import { Award, Globe, Briefcase, FilePenLine, ArrowRight, MapPin, ListChecks as ListChecksIcon, Star, Heart } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';
import { Header } from '@/components/Header';
import { Home as HomeIcon, Users, Store, Heart as HeartIcon, User as UserIcon, Building, Camera, Flower2, Utensils, Gift, Mail, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Autoplay from "embla-carousel-autoplay";


export default function Home() {
  
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  const vendorCategories = [
    { icon: <Building size={24} className="text-foreground" />, name: 'Venue', slug: 'venue' },
    { icon: <Camera size={24} className="text-foreground" />, name: 'Photo', slug: 'photographer' },
    { icon: <Flower2 size={24} className="text-foreground" />, name: 'Decor', slug: 'decoration' },
    { icon: <Utensils size={24} className="text-foreground" />, name: 'Catering', slug: 'catering' },
    { icon: <ListChecksIcon size={24} className="text-foreground" />, name: 'Planner', slug: 'wedding-planner' },
    { icon: <Gift size={24} className="text-foreground" />, name: 'Gifts', slug: 'gifts' },
    { icon: <Mail size={24} className="text-foreground" />, name: 'Invites', slug: 'invitations' },
    { icon: <ArrowRight size={24} className="text-foreground" />, name: 'See all', slug: 'vendors' },
];
  const allVendors = [
    { name: 'Elois Wedding Planner', slug: 'elois-wedding-planner', category: 'Wedding Planner', categorySlug: 'wedding-planner', rating: '5.0', image: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=600&h=400&fit=crop', hint: 'wedding planner flatlay', location: 'Jakarta, ID' },
    { name: 'The Ritz-Carlton', slug: 'the-ritz-carlton', category: 'Venue', categorySlug: 'venue', rating: '4.9', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=400&fit=crop', hint: 'luxury hotel ballroom', location: 'Jakarta, ID' },
    { name: 'Axioo Photography', slug: 'axioo-photography', category: 'Photographer', categorySlug: 'photographer', rating: '4.9', image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=400&fit=crop', hint: 'wedding photography', location: 'Bali, ID' },
    { name: 'Suryanto Decoration', slug: 'suryanto-decoration', category: 'Decoration', categorySlug: 'decoration', rating: '4.8', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=400&fit=crop', hint: 'wedding reception decor', location: 'Jakarta, ID' },
    { name: 'Adhika Catering', slug: 'adhika-catering', category: 'Catering', categorySlug: 'catering', rating: '4.8', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&h=400&fit=crop', hint: 'wedding catering food', location: 'Surabaya, ID' },
    { name: 'The Wedding Gown', slug: 'the-wedding-gown', category: 'Dress & Attire', categorySlug: 'dress-attire', rating: '4.9', image: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=600&h=400&fit=crop', hint: 'wedding dress boutique', location: 'Jakarta, ID' },
    { name: 'Bespoke Invitations', slug: 'bespoke-invitations', category: 'Invitations', categorySlug: 'invitations', rating: '4.7', image: 'https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=600&h=400&fit=crop', hint: 'wedding invitation flatlay', location: 'Bandung, ID' },
  ];

  const vendorsByCategory = allVendors.reduce((acc, vendor) => {
    const { category, categorySlug } = vendor;
    if (!acc[category]) {
      acc[category] = {
        slug: categorySlug,
        vendors: []
      };
    }
    acc[category].vendors.push(vendor);
    return acc;
  }, {} as Record<string, { slug: string; vendors: typeof allVendors }>);


  return (
    <div className="bg-background text-foreground w-full">
       <Header />
      <div className="md:container">
        <main className="space-y-6 pt-0 md:py-6">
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
            <CarouselContent className="-ml-2 md:-ml-0">
                <CarouselItem className="pl-2 md:pl-0">
                  <Link href="/store">
                    <div className="p-1 md:p-0">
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
                <CarouselItem className="pl-2 md:pl-0">
                  <Link href="/inspirations/blog">
                    <div className="p-1 md:p-0">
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
                <CarouselItem className="pl-2 md:pl-0">
                  <Link href="/vendors">
                    <div className="p-1 md:p-0">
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
            <CarouselPrevious className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
            <CarouselNext className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
          </Carousel>
          
          <div className="px-4 md:px-0">
             <Card>
                <CardContent className="p-2 grid grid-cols-2 gap-1 md:p-4 md:grid-cols-4 md:gap-4">
                  <Link href="/weddingsite" className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-muted rounded-lg">
                    <Globe className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Weddingsite</p>
                      <p className="text-xs text-muted-foreground">Manage Site</p>
                    </div>
                  </Link>
                  <Link href="/organizer" className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-muted rounded-lg">
                    <Briefcase className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Organizer</p>
                      <p className="text-xs text-muted-foreground">Manage</p>
                    </div>
                  </Link>
                  <Link href="/checklist" className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-muted rounded-lg">
                    <ListChecksIcon className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Wedding Checklist</p>
                      <p className="text-xs text-muted-foreground">Manage Tasks</p>
                    </div>
                  </Link>
                  <div className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-muted rounded-lg" onClick={() => console.log('Detail clicked')}>
                    <FilePenLine className="text-primary w-5 h-5 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Wedding Detail</p>
                      <p className="text-xs text-muted-foreground">Manage Details</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
          </div>
          
          <Separator className="my-6" />

          <div className="space-y-4 px-4 md:px-0">
            <h2 className="font-bold text-lg">Find Vendors</h2>
            <div className="grid grid-cols-4 gap-4 text-center md:grid-cols-8">
                {vendorCategories.map((item) => (
                    <Link href={`/vendors/${item.slug}`} key={item.name}>
                      <div className="flex flex-col items-center space-y-2">
                          <div className="bg-muted rounded-lg p-3 w-14 h-14 flex items-center justify-center">{item.icon}</div>
                          <span className="text-xs mt-1 text-center">{item.name}</span>
                      </div>
                    </Link>
                ))}
            </div>
          </div>

          <Separator className="my-6"/>

          <div className="space-y-8">
            {Object.entries(vendorsByCategory).map(([category, { slug, vendors }]) => (
              <div key={category} className="space-y-4">
                <div className="flex justify-between items-center px-4 md:px-0">
                  <h2 className="font-bold text-lg">{category}</h2>
                  <Link href={`/vendors/${slug}`}>
                     <Button variant="link" className="text-primary px-0">View All</Button>
                  </Link>
                </div>
                 <Carousel
                    opts={{
                        align: "start",
                        loop: false,
                        dragFree: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="ml-4 md:ml-0">
                        {vendors.map((vendor, index) => (
                            <CarouselItem key={index} className="basis-2/5 pl-2 md:basis-1/4 lg:basis-1/5">
                                <Link href={`/vendors/detail/${vendor.slug}`}>
                                    <Card className="overflow-hidden rounded-lg shadow-sm h-full flex flex-col">
                                        <CardContent className="p-0">
                                          <div className="relative">
                                              <Image src={vendor.image} alt={vendor.name} width={400} height={400} className="object-cover h-auto w-full aspect-[4/3]" data-ai-hint={vendor.hint} />
                                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                              <div className="absolute bottom-0 left-0 p-3 text-white">
                                                  <h3 className="font-bold truncate text-sm">{vendor.name}</h3>
                                                  <div className="flex items-center text-xs text-white/90">
                                                      <MapPin size={10} className="mr-1" /> {vendor.location}
                                                  </div>
                                              </div>
                                              <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white/70 hover:bg-white rounded-full h-8 w-8">
                                                  <HeartIcon size={16} className="text-primary" />
                                              </Button>
                                          </div>
                                        </CardContent>
                                        <div className="p-2 space-y-0.5">
                                            <p className="text-xs text-muted-foreground">{vendor.category}</p>
                                            <div className="flex items-center pt-0.5">
                                                <Star size={12} className="text-yellow-500 fill-current" />
                                                <span className="text-xs font-semibold ml-1">{vendor.rating}</span>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
                <Separator className="my-6"/>
              </div>
            ))}
          </div>
        </main>
      </div>

      <div className="pb-20 md:pb-0">
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
          <div className="flex justify-around py-1">
            <Link href="/" className="flex flex-col items-center text-primary">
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
            <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground">
              <HeartIcon size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-muted-foreground">
              <UserIcon size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
