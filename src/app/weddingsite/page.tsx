
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Heart, Gift, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function WeddingSitePage() {
    const galleryImages = [
        { src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=600&h=600&fit=crop', alt: 'Couple holding hands', hint: 'couple hands' },
        { src: 'https://images.unsplash.com/photo-1541845157-a6d2d100c931?q=80&w=600&h=600&fit=crop', alt: 'Couple laughing', hint: 'couple laughing' },
        { src: 'https://images.unsplash.com/photo-1596231973634-58321c97a223?q=80&w=600&h=600&fit=crop', alt: 'Groom looking at bride', hint: 'groom bride' },
        { src: 'https://images.unsplash.com/photo-1529624926612-9a05b8754b28?q=80&w=600&h=600&fit=crop', alt: 'Wedding details', hint: 'wedding detail' },
        { src: 'https://images.unsplash.com/photo-1523438943922-386d77334a5d?q=80&w=600&h=600&fit=crop', alt: 'Couple in a field', hint: 'couple field' },
        { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=600&h=600&fit=crop', alt: 'Couple silhouette', hint: 'couple silhouette' },
    ];

    return (
        <div className="bg-background text-foreground min-h-screen font-serif">
            <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm shadow-sm">
                <div className="container mx-auto flex justify-center items-center p-4">
                    <nav className="flex items-center space-x-6 text-sm">
                        <Link href="#our-story" className="hover:text-primary transition-colors">Our Story</Link>
                        <Link href="#events" className="hover:text-primary transition-colors">Events</Link>
                        <Link href="#gallery" className="hover:text-primary transition-colors">Gallery</Link>
                        <Link href="#registry" className="hover:text-primary transition-colors">Registry</Link>
                    </nav>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section className="relative h-[80vh] text-white flex flex-col justify-center items-center text-center">
                    <Image
                        src="https://images.unsplash.com/photo-1457439057-a12da2189b65?q=80&w=1920&h=1080&fit=crop"
                        alt="Couple on their wedding day"
                        layout="fill"
                        objectFit="cover"
                        className="z-0"
                        data-ai-hint="wedding couple scenic"
                    />
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <div className="z-20 relative px-4">
                        <h1 className="text-5xl md:text-8xl font-display" style={{fontFamily: "'Dancing Script', cursive"}}>Olivia & Liam</h1>
                        <p className="mt-4 text-lg md:text-2xl tracking-widest uppercase">Are Getting Married</p>
                        <p className="mt-2 text-lg md:text-xl font-light">October 26, 2025</p>
                    </div>
                </section>

                {/* Our Story Section */}
                <section id="our-story" className="py-20 bg-secondary/30">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Our Story</h2>
                        <Separator className="w-24 mx-auto bg-primary/50" />
                        <div className="mt-12 md:flex md:items-center md:gap-12">
                            <div className="md:w-1/2">
                                <Image
                                    src="https://images.unsplash.com/photo-1542742582-419a7c469b43?q=80&w=800&h=600&fit=crop"
                                    alt="Couple smiling"
                                    width={800}
                                    height={600}
                                    className="rounded-lg shadow-xl"
                                    data-ai-hint="happy couple"
                                />
                            </div>
                            <div className="md:w-1/2 mt-8 md:mt-0 text-left">
                                <p className="text-muted-foreground leading-relaxed">
                                    Our journey began on a rainy Tuesday at a small coffee shop downtown. What started as a simple conversation about classic literature soon blossomed into a connection neither of us expected. Through shared dreams, endless laughter, and supporting each other through life's ups and downs, we found our forever in one another.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    Liam proposed under a sky full of stars during our trip to the mountains, the place where we first said "I love you." It was a moment of pure magic, a perfect beginning to our next chapter. We are so excited to celebrate our love with you, our dearest friends and family.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Event Details Section */}
                <section id="events" className="py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>The Wedding</h2>
                        <Separator className="w-24 mx-auto bg-primary/50" />
                        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">We joyfully invite you to be with us as we begin our new life together.</p>
                        <div className="mt-12 grid md:grid-cols-2 gap-8 md:gap-12">
                            <Card className="text-center overflow-hidden">
                                <CardContent className="p-8">
                                    <Heart className="mx-auto w-12 h-12 text-primary/80 mb-4" />
                                    <h3 className="text-2xl font-semibold">The Ceremony</h3>
                                    <p className="text-muted-foreground mt-2">Saturday, October 26, 2025</p>
                                    <p className="text-muted-foreground">3:00 PM</p>
                                    <Separator className="my-4" />
                                    <p className="font-semibold">The Garden Pavilion</p>
                                    <p className="text-sm text-muted-foreground">123 Floral Lane, Meadowville</p>
                                    <Button variant="link" className="text-primary mt-2">
                                        <MapPin className="mr-2 h-4 w-4" />
                                        View Map
                                    </Button>
                                </CardContent>
                            </Card>
                             <Card className="text-center overflow-hidden">
                                <CardContent className="p-8">
                                    <Gift className="mx-auto w-12 h-12 text-primary/80 mb-4" />
                                    <h3 className="text-2xl font-semibold">The Reception</h3>
                                    <p className="text-muted-foreground mt-2">Saturday, October 26, 2025</p>
                                    <p className="text-muted-foreground">5:00 PM</p>
                                    <Separator className="my-4" />
                                    <p className="font-semibold">The Grand Ballroom</p>
                                    <p className="text-sm text-muted-foreground">456 Celebration Ave, Meadowville</p>
                                     <Button variant="link" className="text-primary mt-2">
                                        <MapPin className="mr-2 h-4 w-4" />
                                        View Map
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>
                
                {/* Gallery Section */}
                <section id="gallery" className="py-20 bg-secondary/30">
                    <div className="container mx-auto px-4 text-center">
                       <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Gallery</h2>
                       <Separator className="w-24 mx-auto bg-primary/50" />
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mt-12">
                            {galleryImages.map((img, index) => (
                                <div key={index} className="overflow-hidden rounded-lg shadow-md aspect-square">
                                    <Image src={img.src} alt={img.alt} width={600} height={600} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" data-ai-hint={img.hint} />
                                </div>
                            ))}
                       </div>
                    </div>
                </section>

                {/* Registry Section */}
                <section id="registry" className="py-20">
                    <div className="container mx-auto px-4 text-center">
                        <Gift className="mx-auto w-12 h-12 text-primary/80 mb-4" />
                        <h2 className="text-3xl md:text-4xl font-semibold mb-4">Wedding Registry</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Your presence at our wedding is the greatest gift of all. However, should you wish to honour us with a gift, a contribution to our wishing well would be gratefully accepted.
                        </p>
                         <Button className="mt-8 rounded-full" size="lg">View Registry</Button>
                    </div>
                </section>
                 
                 {/* RSVP Section */}
                <section id="rsvp" className="py-20 bg-primary/10">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Kindly Respond</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Please let us know if you can celebrate with us by September 26, 2025.
                        </p>
                         <Button className="mt-8 rounded-full" size="lg">RSVP Now</Button>
                    </div>
                </section>

            </main>
            
            <footer className="py-8 bg-secondary/50 text-center">
                <div className="container mx-auto px-4">
                     <p className="text-2xl font-display" style={{fontFamily: "'Dancing Script', cursive"}}>O & L</p>
                    <p className="text-sm text-muted-foreground mt-2">&copy; 2025 Olivia & Liam. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}

