
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, Ticket, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Separator } from "@/components/ui/separator";

const allEventsData = {
    'bridestory-market-2025': {
        slug: 'bridestory-market-2025',
        title: 'Bridestory Market 2025',
        date: '4 - 7 September 2025',
        location: 'ICE BSD Hall 3-3A',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&h=600&fit=crop',
        hint: 'wedding exhibition hall',
        description: 'Pameran pernikahan terbesar di Indonesia kembali hadir! Temukan lebih dari 500 vendor pernikahan terbaik dari berbagai kategori, mulai dari venue, katering, dekorasi, hingga fotografi. Dapatkan inspirasi, konsultasi gratis, dan penawaran eksklusif yang hanya bisa Anda temukan di sini. Jangan lewatkan kesempatan untuk merencanakan pernikahan impian Anda bersama para ahli di industri ini.',
        floorPlanImage: 'https://images.unsplash.com/photo-1614995168902-ab161313396c?q=80&w=1200&h=800&fit=crop',
        floorPlanHint: 'convention floor plan',
        vendors: ['Axioo Photography', 'The Ritz-Carlton', 'Adhika Catering', 'Elois Wedding Planner', 'Suryanto Decoration', 'The Wedding Gown']
    },
    'wedding-expo-surabaya': {
        slug: 'wedding-expo-surabaya',
        title: 'Wedding Expo Surabaya',
        date: '12 - 14 Oktober 2025',
        location: 'Grand City Convention and Exhibition',
        image: 'https://images.unsplash.com/photo-1542119776-6819973229b4?q=80&w=1200&h=600&fit=crop',
        hint: 'wedding expo',
        description: 'Jangan lewatkan pameran pernikahan terbesar di Surabaya. Dapatkan diskon eksklusif dan berbagai penawaran menarik lainnya dari vendor-vendor terkemuka di Jawa Timur.',
        floorPlanImage: 'https://images.unsplash.com/photo-1614995168902-ab161313396c?q=80&w=1200&h=800&fit=crop',
        floorPlanHint: 'convention floor plan',
        vendors: ['Java Paragon Hotel', 'David Lee Photography', 'Surabaya Catering Services', 'Royal Decor']
    },
    'bali-wedding-fair': {
        slug: 'bali-wedding-fair',
        title: 'Bali Wedding Fair',
        date: '8 - 10 November 2025',
        location: 'Bali Nusa Dua Convention Center',
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&h=600&fit=crop',
        hint: 'bali wedding fair',
        description: 'Temukan inspirasi untuk pernikahan impianmu di Bali. Konsultasi langsung dengan vendor-vendor pernikahan ternama yang ahli dalam menciptakan pernikahan destinasi yang tak terlupakan.',
        floorPlanImage: 'https://images.unsplash.com/photo-1614995168902-ab161313396c?q=80&w=1200&h=800&fit=crop',
        floorPlanHint: 'convention floor plan',
        vendors: ['The Four Seasons', 'Bali Signature', 'Gourmet Catering Bali', 'Bloom Decoration']
    }
};

export default function EventDetailPage() {
    const params = useParams();
    const router = useRouter();
    const eventSlug = params.slug as keyof typeof allEventsData;
    const event = allEventsData[eventSlug];

    if (!event) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p>Event not found.</p>
            </div>
        );
    }

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
            <header className="sticky top-0 z-10 bg-background flex items-center p-3 shadow-sm md:hidden">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0">
                    <ArrowLeft className="cursor-pointer" />
                </Button>
                <h1 className="text-lg font-semibold mx-auto truncate px-4">{event.title}</h1>
                <div className="w-6"/>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <Card className="overflow-hidden rounded-lg shadow-lg">
                            <Image
                                src={event.image}
                                alt={event.title}
                                width={1200}
                                height={600}
                                className="w-full h-auto object-cover"
                                data-ai-hint={event.hint}
                            />
                        </Card>
                        <div className="mt-6">
                            <Tabs defaultValue="about" className="w-full">
                                <TabsList className="grid w-full grid-cols-3">
                                    <TabsTrigger value="about">About</TabsTrigger>
                                    <TabsTrigger value="floorplan">Floor Plan</TabsTrigger>
                                    <TabsTrigger value="vendors">Vendors</TabsTrigger>
                                </TabsList>
                                <TabsContent value="about" className="mt-4 prose max-w-none text-muted-foreground">
                                    <p>{event.description}</p>
                                </TabsContent>
                                <TabsContent value="floorplan" className="mt-4">
                                     <Image
                                        src={event.floorPlanImage}
                                        alt="Floor Plan"
                                        width={1200}
                                        height={800}
                                        className="w-full h-auto object-cover rounded-lg border"
                                        data-ai-hint={event.floorPlanHint}
                                    />
                                </TabsContent>
                                <TabsContent value="vendors" className="mt-4">
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {event.vendors.map((vendor, index) => (
                                            <div key={index} className="bg-muted p-3 rounded-lg text-center text-sm">
                                                {vendor}
                                            </div>
                                        ))}
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <Card className="sticky top-24 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-2xl">{event.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start">
                                    <Calendar className="w-5 h-5 mr-3 mt-1 text-primary" />
                                    <div>
                                        <p className="font-semibold">Date</p>
                                        <p className="text-muted-foreground">{event.date}</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-start">
                                    <MapPin className="w-5 h-5 mr-3 mt-1 text-primary" />
                                    <div>
                                        <p className="font-semibold">Location</p>
                                        <p className="text-muted-foreground">{event.location}</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-start">
                                    <Users className="w-5 h-5 mr-3 mt-1 text-primary" />
                                    <div>
                                        <p className="font-semibold">Exhibitors</p>
                                        <p className="text-muted-foreground">{event.vendors.length}+ Vendors</p>
                                    </div>
                                </div>
                                <Separator />
                                <Button className="w-full bg-primary" size="lg">
                                    <Ticket className="mr-2" />
                                    Get Your Tickets
                                </Button>
                                <Button variant="outline" className="w-full">
                                    Visit Website
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
