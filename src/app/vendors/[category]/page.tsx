
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Filter, ArrowLeft, Heart, Star, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { Home as HomeIcon, Users as UsersIcon, Store, Heart as HeartIcon, User } from 'lucide-react';
import React from "react";
import { Input } from "@/components/ui/input";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";

const allVendors = [
    { name: 'Elois Wedding Planner', slug: 'elois-wedding-planner', category: 'Wedding Planner', categorySlug: 'wedding-planner', rating: '5.0', image: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=600&h=400&fit=crop', hint: 'wedding planner flatlay', location: 'Jakarta, ID' },
    { name: 'The Ritz-Carlton', slug: 'the-ritz-carlton', category: 'Venue', categorySlug: 'venue', rating: '4.9', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=400&fit=crop', hint: 'luxury hotel ballroom', location: 'Jakarta, ID' },
    { name: 'Axioo Photography', slug: 'axioo-photography', category: 'Photography', categorySlug: 'photographer', rating: '4.9', image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=400&fit=crop', hint: 'wedding photography', location: 'Bali, ID' },
    { name: 'Adhika Catering', slug: 'adhika-catering', category: 'Catering', categorySlug: 'catering', rating: '4.8', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&h=400&fit=crop', hint: 'wedding catering food', location: 'Surabaya, ID' },
    { name: 'Suryanto Decoration', slug: 'suryanto-decoration', category: 'Decoration', categorySlug: 'decoration', rating: '4.8', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=400&fit=crop', hint: 'wedding reception decor', location: 'Jakarta, ID' },
    { name: 'The Wedding Gown', slug: 'the-wedding-gown', category: 'Dress & Attire', categorySlug: 'dress-attire', rating: '4.9', image: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=600&h=400&fit=crop', hint: 'wedding dress boutique', location: 'Jakarta, ID' },
    { name: 'Bespoke Invitations', slug: 'bespoke-invitations', category: 'Invitations', categorySlug: 'invitations', rating: '4.7', image: 'https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=600&h=400&fit=crop', hint: 'wedding invitation flatlay', location: 'Bandung, ID' },
];

const categoryNames: { [key: string]: string } = {
    'venue': 'Venue',
    'photographer': 'Photography',
    'decoration': 'Decoration',
    'catering': 'Catering',
    'wedding-planner': 'Wedding Planner',
    'gifts': 'Gifts & Favors',
    'invitations': 'Invitations',
    'dress-attire': 'Dress & Attire',
    'vendors': 'All Vendors',
    'exclusive-offer': 'Bride Exclusive Offer',
    'accessories': 'Wedding Accessories',
    'bridal': 'Bridal',
    'online-services': 'Online Services',
    'mens-formalwear': "Men's Formal Wear",
    'hair-makeup': 'Hair & Makeup',
    'entertainment': 'Entertainment',
    'videography': 'Videography',
    'mens-accessories': 'Men Accessories',
    'jewelry': 'Jewelry',
    'event-rentals': 'Event Rentals',
    'honeymoon': 'Honeymoon'
};


export default function VendorCategoryPage() {
    const params = useParams();
    const router = useRouter();
    const categorySlug = params.category as string;
    
    const vendors = categorySlug === 'vendors' 
        ? allVendors 
        : allVendors.filter(vendor => vendor.categorySlug === categorySlug);

    const categoryName = categoryNames[categorySlug] || 'Vendor Category';

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
          <header className="sticky top-0 z-10 bg-background flex items-center p-3 shadow-sm md:hidden">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-2 shrink-0">
                <ArrowLeft />
            </Button>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input placeholder={`Cari di ${categoryName}...`} className="pl-10 w-full bg-muted border-muted rounded-full" />
            </div>
            <Button variant="ghost" size="icon" className="ml-2">
              <Filter size={20} />
            </Button>
          </header>

          <main className="p-4 md:container md:mx-auto">
            <div className="hidden md:flex items-center text-sm text-muted-foreground mb-4">
                <Link href="/vendors" className="hover:text-primary">Vendor</Link>
                <ChevronRight size={16} className="mx-1" />
                <span className="text-foreground">{categoryName}</span>
            </div>
            <h1 className="text-2xl font-bold mb-4 hidden md:block">{categoryName}</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {vendors.map((vendor, index) => (
                <Link key={index} href={`/vendors/detail/${vendor.slug}`}>
                    <Card className="overflow-hidden rounded-lg shadow-sm h-full">
                    <CardContent className="p-0">
                        <div className="relative">
                        <Image src={vendor.image} alt={vendor.name} width={400} height={400} className="w-full h-auto object-cover aspect-[4/3]" data-ai-hint={vendor.hint}/>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-white/70 hover:bg-white rounded-full h-8 w-8">
                            <Heart size={16} className="text-primary" />
                        </Button>
                        </div>
                        <div className="p-3">
                        <h3 className="font-bold text-sm truncate">{vendor.name}</h3>
                        <p className="text-xs text-muted-foreground">{vendor.category}</p>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <MapPin size={12} className="mr-1" /> {vendor.location}
                        </div>
                        <div className="flex items-center mt-2">
                            <Star size={14} className="text-yellow-500 fill-current" />
                            <span className="text-xs ml-1 font-bold">{vendor.rating}</span>
                        </div>
                        </div>
                    </CardContent>
                    </Card>
                </Link>
              ))}
            </div>
            {vendors.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    <p>Tidak ada vendor yang ditemukan untuk kategori ini.</p>
                </div>
            )}
          </main>

          <div className="pb-20 md:pb-0">
            <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
              <div className="flex justify-around py-2">
                <Link href="/" className="flex flex-col items-center text-muted-foreground">
                  <HomeIcon size={24} />
                  <span className="text-xs mt-1">Home</span>
                </Link>
                <Link href="/vendors" className="flex flex-col items-center text-primary">
                  <UsersIcon size={24} />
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
                  <User size={24} />
                  <span className="text-xs mt-1">Profile</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
    );
}
