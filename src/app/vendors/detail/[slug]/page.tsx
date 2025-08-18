
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ChevronRight, MessageSquare, Phone, Share2, Star, MapPin, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

// Mock data for vendors. In a real app, this would come from an API.
const allVendorsData: any = {
    'elois-wedding-planner': {
        name: 'Elois Wedding Planner',
        category: 'Wedding Planner',
        rating: '5.0',
        reviews: 152,
        location: 'Jakarta, ID',
        avatar: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=100&h=100&fit=crop',
        avatarHint: 'wedding planner logo',
        images: [
            { src: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=800&h=600&fit=crop', hint: 'wedding planning details' },
            { src: 'https://images.unsplash.com/photo-1523438943922-386d77334a5d?q=80&w=800&h=600&fit=crop', hint: 'wedding setup' },
            { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&h=600&fit=crop', hint: 'wedding aisle decor' },
            { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd51725?q=80&w=800&h=600&fit=crop', hint: 'wedding reception' },
            { src: 'https://images.unsplash.com/photo-1521133573892-e449261b3964?q=80&w=800&h=600&fit=crop', hint: 'restaurant wedding' },
            { src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&h=600&fit=crop', hint: 'wedding decoration' },
        ],
        about: 'Elois Wedding Planner is a passionate team of event professionals dedicated to creating unforgettable wedding experiences. With over 10 years in the industry, we pride ourselves on our meticulous attention to detail, creative designs, and a vast network of trusted vendors. We believe that every couple deserves a unique and stress-free journey to their big day.',
        packages: [
            { name: 'Full Wedding Planning', price: 'IDR 50,000,000', description: 'Complete planning from A to Z, including vendor management, budget, and coordination.' },
            { name: 'Day-Of Coordination', price: 'IDR 15,000,000', description: 'Ensure your wedding day runs smoothly with our professional coordination team.' },
            { name: 'Intimate Wedding Package', price: 'IDR 30,000,000', description: 'Perfect for smaller celebrations up to 50 guests.' },
        ],
        testimonials: [
            { name: 'Sarah & Tom', quote: 'The best decision we made for our wedding! They took care of everything, and the day was absolutely perfect. Highly recommend!', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=100&h=100&fit=crop', hint: 'happy client portrait' },
            { name: 'Andi & Rina', quote: 'Professional, creative, and so easy to work with. Our wedding was more beautiful than we could have ever imagined.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&h=100&fit=crop', hint: 'satisfied couple portrait' },
        ]
    },
    'axioo-photography': {
        name: 'Axioo Photography',
        category: 'Photographer',
        rating: '4.9',
        reviews: 210,
        location: 'Bali, ID',
        avatar: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=100&h=100&fit=crop',
        avatarHint: 'photography studio logo',
        images: [
            { src: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=800&h=600&fit=crop', hint: 'bride and groom portrait' },
            { src: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=800&h=600&fit=crop', hint: 'traditional prewedding photoshoot' },
            { src: 'https://images.unsplash.com/photo-1611062194380-381b1a7f7b76?q=80&w=800&h=600&fit=crop', hint: 'minimalist prewedding stairs' },
            { src: 'https://images.unsplash.com/photo-1542042161-d19331191071?q=80&w=800&h=600&fit=crop', hint: 'wedding photography session' },
            { src: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=800&h=600&fit=crop', hint: 'couple prewedding nusantara' },
            { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&h=600&fit=crop', hint: 'couple holding hands' },
        ],
        about: 'Axioo Photography is a collective of photographers, videographers, and storytellers who believe in capturing moments of love in their most authentic form. Our style is a blend of fine art and photojournalism, creating timeless images that you will cherish for a lifetime. We are based in Bali but travel worldwide to capture beautiful stories.',
        packages: [
            { name: 'Pre-Wedding Photoshoot', price: 'IDR 25,000,000', description: 'A full-day photoshoot at up to 3 locations, including 100 edited photos and a premium album.' },
            { name: 'Wedding Day Documentation', price: 'IDR 45,000,000', description: '10 hours of coverage by 2 photographers and 2 videographers, including a cinematic wedding film.' },
            { name: 'Engagement Session', price: 'IDR 10,000,000', description: 'A 2-hour lifestyle photoshoot to celebrate your engagement.' },
        ],
        testimonials: [
            { name: 'Olivia & Liam', quote: 'Axioo captured our day perfectly. The photos are stunning and truly reflect the joy and love we felt. We couldn\'t be happier!', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&fit=crop', hint: 'happy bride portrait' },
            { name: 'Beni & Gita', quote: 'They made us feel so comfortable in front of the camera. The result is a collection of natural, beautiful photos that we will treasure forever. Thank you, Axioo!', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&fit=crop', hint: 'happy couple portrait' },
        ]
    },
    'suryanto-decoration': {
        name: 'Suryanto Decoration',
        category: 'Decoration',
        rating: '4.8',
        reviews: 95,
        location: 'Jakarta, ID',
        avatar: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=100&h=100&fit=crop',
        avatarHint: 'decoration company logo',
        images: [
            { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&h=600&fit=crop', hint: 'outdoor wedding reception' },
            { src: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=800&h=600&fit=crop', hint: 'wedding floral backdrop' },
            { src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&h=600&fit=crop', hint: 'luxury ballroom decor' },
            { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&h=600&fit=crop', hint: 'pink wedding theme' },
            { src: 'https://images.unsplash.com/photo-1587823521362-e6133d45541e?q=80&w=800&h=600&fit=crop', hint: 'wedding color palette' },
            { src: 'https://images.unsplash.com/photo-1542119776-6819973229b4?q=80&w=800&h=600&fit=crop', hint: 'wedding expo decor' },
        ],
        about: 'Suryanto Decoration transforms spaces into magical wedding venues. We specialize in creating bespoke themes that reflect your personality, from classic elegance to modern romance. Our team of designers and florists work together to ensure every detail is perfect, creating an unforgettable atmosphere for you and your guests.',
        packages: [
            { name: 'Classic Elegance Package', price: 'IDR 80,000,000', description: 'Full venue decoration with a classic and timeless theme, including stage, aisle, and table centerpieces.' },
            { name: 'Modern Romance Package', price: 'IDR 120,000,000', description: 'A chic and modern decor setup with custom lighting and premium floral arrangements.' },
            { name: 'Floral Fantasy Package', price: 'IDR 95,000,000', description: 'An abundance of fresh flowers to create a lush, garden-like feel indoors or outdoors.' },
        ],
        testimonials: [
            { name: 'Eka & Dwi', quote: 'The decoration was breathtaking! It was exactly what we dreamed of and more. Thank you, Suryanto Decoration, for making our venue so magical.', avatar: 'https://images.unsplash.com/photo-1520466809213-7b9a56adcd45?q=80&w=100&h=100&fit=crop', hint: 'happy client couple' },
            { name: 'Fajar & Senja', quote: 'Our guests couldn\'t stop complimenting the decor. The team was so professional and brought our vision to life flawlessly.', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=100&h=100&fit=crop', hint: 'satisfied client man' },
        ]
    },
};


export default function VendorDetailPage() {
    const params = useParams();
    const vendorSlug = params.slug as string;
    const vendor = allVendorsData[vendorSlug];

    if (!vendor) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p>Vendor not found.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
            <header className="sticky top-0 z-10 bg-background flex justify-between items-center p-3 shadow-sm md:hidden">
                <Link href="/vendors">
                    <ArrowLeft className="cursor-pointer" />
                </Link>
                <h1 className="text-lg font-semibold mx-auto truncate px-4">{vendor.name}</h1>
                <div className="flex items-center">
                    <Button variant="ghost" size="icon">
                        <Share2 size={20} />
                    </Button>
                     <Button variant="ghost" size="icon">
                        <Heart size={20} />
                    </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                 <div className="hidden md:flex items-center text-sm text-muted-foreground mb-4">
                    <Link href="/vendors" className="hover:text-primary">Vendor</Link>
                    <ChevronRight size={16} className="mx-1" />
                    <span className="text-foreground truncate max-w-xs">{vendor.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <div className="mt-8">
                             <Tabs defaultValue="portfolio" className="w-full">
                                <TabsList className="grid w-full grid-cols-4">
                                    <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                                    <TabsTrigger value="about">About</TabsTrigger>
                                    <TabsTrigger value="packages">Packages</TabsTrigger>
                                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                                </TabsList>
                                <TabsContent value="portfolio" className="mt-4">
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
                                        {vendor.images.map((img: any, index: number) => (
                                            <div key={index} className="rounded-lg overflow-hidden aspect-square">
                                                <Image 
                                                    src={img.src} 
                                                    alt={img.hint} 
                                                    width={400} 
                                                    height={400} 
                                                    className="w-full h-full object-cover"
                                                    data-ai-hint={img.hint}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </TabsContent>
                                <TabsContent value="about" className="mt-4 prose max-w-none text-muted-foreground">
                                    <p>{vendor.about}</p>
                                </TabsContent>
                                <TabsContent value="packages" className="mt-4 space-y-4">
                                     {vendor.packages.map((pkg: any, index: number) => (
                                        <Card key={index}>
                                            <CardContent className="p-4">
                                                <h4 className="font-semibold">{pkg.name}</h4>
                                                <p className="text-primary font-bold mt-1">{pkg.price}</p>
                                                <p className="text-sm text-muted-foreground mt-1">{pkg.description}</p>
                                            </CardContent>
                                        </Card>
                                     ))}
                                </TabsContent>
                                <TabsContent value="reviews" className="mt-4 space-y-6">
                                     {vendor.testimonials.map((testimonial: any, index: number) => (
                                         <div key={index} className="flex items-start gap-4">
                                             <Avatar>
                                                <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                             </Avatar>
                                             <div>
                                                 <p className="font-semibold">{testimonial.name}</p>
                                                 <p className="text-sm text-muted-foreground italic">"{testimonial.quote}"</p>
                                             </div>
                                         </div>
                                     ))}
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-2">
                        <Card className="sticky top-24 shadow-lg">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <Avatar className="w-16 h-16">
                                    <AvatarImage src={vendor.avatar} alt={vendor.name} data-ai-hint={vendor.avatarHint} />
                                    <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <CardTitle className="text-2xl">{vendor.name}</CardTitle>
                                    <p className="text-muted-foreground">{vendor.category}</p>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-around items-center text-center bg-muted p-3 rounded-lg">
                                    <div>
                                        <p className="font-bold text-lg">{vendor.rating}</p>
                                        <p className="text-xs text-muted-foreground">Rating</p>
                                    </div>
                                    <Separator orientation="vertical" className="h-8" />
                                    <div>
                                        <p className="font-bold text-lg">{vendor.reviews}</p>
                                        <p className="text-xs text-muted-foreground">Reviews</p>
                                    </div>
                                     <Separator orientation="vertical" className="h-8" />
                                    <div>
                                        <p className="font-bold text-lg">10+</p>
                                        <p className="text-xs text-muted-foreground">Years</p>
                                    </div>
                                </div>
                                
                                <div className="mt-4 space-y-3">
                                    <div className="flex items-center">
                                        <MapPin className="w-5 h-5 mr-3 text-primary" />
                                        <span className="text-muted-foreground">{vendor.location}</span>
                                    </div>
                                     <div className="flex items-center">
                                        <Phone className="w-5 h-5 mr-3 text-primary" />
                                        <span className="text-muted-foreground">+62 123 4567 8910</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-col gap-3">
                                    <Button size="lg" className="w-full bg-primary">
                                        <MessageSquare className="mr-2" />
                                        Chat
                                    </Button>
                                    <Button size="lg" variant="outline" className="w-full">
                                        <Heart className="mr-2" />
                                        Follow
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
