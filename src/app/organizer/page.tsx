
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, MessageSquare, Calendar, Users, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Home as HomeIcon, Heart as HeartIcon, Store as StoreIcon, User as UserIcon, ListChecks } from 'lucide-react';

const services = [
    {
        title: 'Full Wedding Planning',
        description: 'From conception to execution, we handle every detail so you can enjoy your engagement stress-free. We cover vendor selection, budget management, design, and full coordination.',
        icon: <CheckCircle className="w-8 h-8 text-primary" />
    },
    {
        title: 'Day-of Coordination',
        description: 'For couples who have planned their wedding but want a professional to execute their vision on the big day. We manage the timeline, vendors, and all logistics.',
        icon: <Calendar className="w-8 h-8 text-primary" />
    },
    {
        title: 'Custom Packages',
        description: 'Need something more specific? We can create a custom package tailored to your unique needs, whether it\'s just vendor recommendations or design assistance.',
        icon: <Star className="w-8 h-8 text-primary" />
    }
];

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1523438943922-386d77334a5d?q=80&w=600&h=600&fit=crop', alt: 'Wedding setup', hint: 'wedding reception setup' },
    { src: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=600&h=600&fit=crop', alt: 'Planning session', hint: 'wedding planning details' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=600&fit=crop', alt: 'Wedding aisle', hint: 'wedding ceremony aisle' },
    { src: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=600&fit=crop', alt: 'Happy couple', hint: 'happy wedding couple' },
];

const testimonials = [
    {
        name: 'Olivia & Liam',
        quote: 'Working with them was the best decision we made! Our wedding day was absolutely flawless, and we didn\'t have to worry about a single thing. They brought our dream to life.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&fit=crop',
        hint: 'happy woman portrait'
    },
    {
        name: 'Noah & Emma',
        quote: 'The attention to detail was incredible. They listened to our vision and executed it perfectly, adding creative touches we never would have thought of. Highly recommended!',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&fit=crop',
        hint: 'happy man portrait'
    }
];

export default function OrganizerPage() {
    return (
        <div className="bg-background text-foreground min-h-screen font-serif">
            <Header />

            <main>
                {/* Hero Section */}
                <section className="relative h-[60vh] text-white flex flex-col justify-center items-center text-center">
                    <Image
                        src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1920&h=1080&fit=crop"
                        alt="Wedding planning session"
                        layout="fill"
                        objectFit="cover"
                        className="z-0"
                        data-ai-hint="wedding planning"
                    />
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    <div className="z-20 relative px-4">
                        <h1 className="text-4xl md:text-6xl font-display" style={{fontFamily: "'Dancing Script', cursive"}}>Your Dream Wedding, Perfectly Planned</h1>
                        <p className="mt-4 text-lg md:text-xl max-w-2xl">We are passionate about creating unforgettable moments. Let us handle the details, so you can cherish the day.</p>
                        <Button className="mt-8 rounded-full" size="lg">Book a Free Consultation</Button>
                    </div>
                </section>

                {/* Our Services Section */}
                <section id="services" className="py-20 bg-secondary/30">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Our Services</h2>
                        <Separator className="w-24 mx-auto bg-primary/50" />
                        <div className="mt-12 grid md:grid-cols-3 gap-8">
                            {services.map((service, index) => (
                                <Card key={index} className="text-center bg-card">
                                    <CardContent className="p-8 flex flex-col items-center">
                                        <div className="p-4 bg-primary/10 rounded-full mb-4">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                                        <p className="text-muted-foreground">{service.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section id="why-us" className="py-20">
                    <div className="container mx-auto px-4 text-center">
                         <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Why Choose Us?</h2>
                        <Separator className="w-24 mx-auto bg-primary/50" />
                        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
                            <div className="flex items-start gap-4">
                                <CheckCircle className="w-10 h-10 text-primary mt-1" />
                                <div>
                                    <h3 className="text-lg font-semibold">Experienced Professionals</h3>
                                    <p className="text-muted-foreground text-sm">Our team has years of experience in the industry.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <Star className="w-10 h-10 text-primary mt-1" />
                                <div>
                                    <h3 className="text-lg font-semibold">Creative & Personal</h3>
                                    <p className="text-muted-foreground text-sm">We tailor every wedding to reflect the couple's unique style.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <Users className="w-10 h-10 text-primary mt-1" />
                                <div>
                                    <h3 className="text-lg font-semibold">Trusted Vendors</h3>
                                    <p className="text-muted-foreground text-sm">We have a network of the best vendors in the business.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MessageSquare className="w-10 h-10 text-primary mt-1" />
                                <div>
                                    <h3 className="text-lg font-semibold">Seamless Communication</h3>
                                    <p className="text-muted-foreground text-sm">We keep you updated every step of the way.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gallery Section */}
                <section id="gallery" className="py-20 bg-secondary/30">
                    <div className="container mx-auto px-4 text-center">
                       <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Our Work</h2>
                       <Separator className="w-24 mx-auto bg-primary/50" />
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mt-12">
                            {galleryImages.map((img, index) => (
                                <div key={index} className="overflow-hidden rounded-lg shadow-md aspect-square">
                                    <Image src={img.src} alt={img.alt} width={600} height={600} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" data-ai-hint={img.hint} />
                                </div>
                            ))}
                       </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section id="testimonials" className="py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl md:text-5xl font-display text-primary mb-4" style={{fontFamily: "'Dancing Script', cursive"}}>Happy Couples</h2>
                        <Separator className="w-24 mx-auto bg-primary/50" />
                        <div className="mt-12 grid md:grid-cols-2 gap-8">
                            {testimonials.map((testimonial, index) => (
                                <Card key={index} className="bg-card border-none shadow-none">
                                    <CardContent className="p-6 flex flex-col items-center">
                                        <Image src={testimonial.avatar} alt={testimonial.name} width={80} height={80} className="rounded-full mb-4" data-ai-hint={testimonial.hint} />
                                        <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                                        <p className="font-semibold mt-4">- {testimonial.name}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section id="contact" className="py-20 bg-primary text-primary-foreground">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Plan Your Perfect Day</h2>
                        <p className="max-w-2xl mx-auto mb-8">
                            Ready to start the conversation? Contact us today for a complimentary consultation and let's make your wedding dreams a reality.
                        </p>
                         <Button variant="secondary" className="rounded-full" size="lg">Get In Touch</Button>
                    </div>
                </section>
            </main>
            
            <footer className="py-8 bg-secondary/50 text-center">
                <div className="container mx-auto px-4">
                     <p className="text-2xl font-display" style={{fontFamily: "'Dancing Script', cursive"}}>WOKU Organizer</p>
                    <p className="text-sm text-muted-foreground mt-2">&copy; 2025 WOKU. All Rights Reserved.</p>
                </div>
            </footer>

            <div className="pb-20 md:pb-0">
                <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
                    <div className="flex justify-around py-2">
                        <Link href="/" className="flex flex-col items-center text-muted-foreground">
                            <HomeIcon size={24} />
                            <span className="text-xs mt-1">Home</span>
                        </Link>
                        <Link href="/vendors" className="flex flex-col items-center text-primary">
                            <Users size={24} />
                            <span className="text-xs mt-1">Vendors</span>
                        </Link>
                        <Link href="/store" className="flex flex-col items-center text-muted-foreground">
                            <StoreIcon size={24} />
                            <span className="text-xs mt-1">Store</span>
                        </Link>
                         <Link href="/checklist" className="flex flex-col items-center text-muted-foreground">
                            <ListChecks size={24} />
                            <span className="text-xs mt-1">Checklist</span>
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
