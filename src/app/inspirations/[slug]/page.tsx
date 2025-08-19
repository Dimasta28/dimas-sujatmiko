
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Share2, Heart, Eye, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const allInspirationsData = {
    'zetira-raul-prewedding': {
        slug: 'zetira-raul-prewedding',
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang',
        views: '1.1M',
        image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=800&h=1200&fit=crop',
        hint: 'traditional prewedding photoshoot',
        description: 'A beautiful and authentic Minangnese pre-wedding photoshoot that captures the essence of cultural heritage and love.',
        author: 'Axioo Photography',
        authorImage: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=100&h=100&fit=crop',
        relatedImages: [
            { slug: 'modern-minimalist-prewedding', image: 'https://images.unsplash.com/photo-1611062194380-381b1a7f7b76?q=80&w=600&h=900&fit=crop', hint: 'minimalist prewedding' },
            { slug: 'always-forever-love', image: 'https://images.unsplash.com/photo-1599351432838-348b6f5d8833?q=80&w=600&h=750&fit=crop', hint: 'wedding rings hands' },
            { slug: 'romantic-outdoor-reception', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=800&fit=crop', hint: 'outdoor wedding reception' },
        ]
    },
    // Add other inspiration data here...
};

// Populate other inspirations to avoid "not found" errors
const otherInspirations = [
    { slug: 'modern-minimalist-prewedding', title: 'Modern Minimalist Pre-wedding' },
    { slug: 'always-forever-love', title: 'Always & Forever' },
    { slug: 'christian-wedding-ceremony', title: 'Christian Wedding Ceremony' },
    { slug: 'romantic-outdoor-reception', title: 'Romantic Outdoor Reception' },
    { slug: 'grand-ballroom-reception', title: 'Grand Ballroom Reception' },
    { slug: 'family-portrait-session', title: 'Elegant Family Portrait Session' },
    { slug: 'simple-floral-backdrop', title: 'Simple and Elegant Floral Backdrop' },
    { slug: 'modern-bride-and-groom', title: 'Modern Bride and Groom Style' },
    { slug: 'black-and-white-wedding', title: 'This Kind of Wedding' },
    { slug: 'lantern-release-ceremony', title: 'Magical Lantern Release Ceremony' },
    { slug: 'blush-pink-wedding-theme', title: 'Blush Pink Wedding Theme' },
];

otherInspirations.forEach(item => {
    if (!allInspirationsData[item.slug as keyof typeof allInspirationsData]) {
        allInspirationsData[item.slug as keyof typeof allInspirationsData] = {
            slug: item.slug,
            category: 'Wedding Ideas',
            title: item.title,
            views: '100k',
            image: `https://placehold.co/800x1200.png`,
            hint: 'placeholder image',
            description: `Details for ${item.title}.`,
            author: 'Anonymous Vendor',
            authorImage: 'https://placehold.co/100x100.png',
            relatedImages: []
        };
    }
});


export default function InspirationDetailPage() {
    const params = useParams();
    const router = useRouter();
    const inspirationSlug = params.slug as keyof typeof allInspirationsData;
    const inspiration = allInspirationsData[inspirationSlug];

    if (!inspiration) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p>Inspiration not found.</p>
            </div>
        );
    }

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
            <header className="sticky top-0 z-10 bg-background flex justify-between items-center p-3 shadow-sm md:hidden">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0">
                    <ArrowLeft className="cursor-pointer" />
                </Button>
                <div className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={inspiration.authorImage} alt={inspiration.author} data-ai-hint="vendor logo" />
                        <AvatarFallback>{inspiration.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">{inspiration.author}</span>
                </div>
                <Button variant="ghost" size="icon">
                    <MoreHorizontal />
                </Button>
            </header>

            <main className="container mx-auto px-4 py-4 md:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3 lg:col-start-2">
                        <Card className="rounded-lg overflow-hidden shadow-xl">
                            <CardContent className="p-0">
                                <Image
                                    src={inspiration.image}
                                    alt={inspiration.title}
                                    width={800}
                                    height={1200}
                                    className="w-full h-auto object-contain"
                                    data-ai-hint={inspiration.hint}
                                />
                                <div className="p-4 space-y-4">
                                    <div className="hidden md:flex justify-between items-center">
                                         <div className="flex items-center space-x-3">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={inspiration.authorImage} alt={inspiration.author} data-ai-hint="vendor logo" />
                                                <AvatarFallback>{inspiration.author.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold">{inspiration.author}</p>
                                                <p className="text-xs text-muted-foreground">{inspiration.category}</p>
                                            </div>
                                        </div>
                                        <Button>Follow</Button>
                                    </div>
                                    <div>
                                        <h1 className="text-lg font-semibold">{inspiration.title}</h1>
                                        <p className="text-sm text-muted-foreground mt-1">{inspiration.description}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex space-x-4 text-muted-foreground">
                                             <Button variant="ghost" size="icon" className="w-auto h-auto p-0">
                                                <Heart size={22} />
                                             </Button>
                                              <Button variant="ghost" size="icon" className="w-auto h-auto p-0">
                                                <Share2 size={22} />
                                              </Button>
                                        </div>
                                        <span className="text-xs text-muted-foreground flex items-center">
                                            <Eye size={14} className="mr-1.5" /> {inspiration.views}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                 <div className="mt-12">
                    <h2 className="text-xl font-bold text-center mb-6">More to Inspire You</h2>
                     <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                        {inspiration.relatedImages.map((related, index) => (
                             <Link key={index} href={`/inspirations/${related.slug}`} className="block break-inside-avoid">
                                <Card className="overflow-hidden rounded-lg shadow-sm cursor-pointer h-full relative group">
                                    <Image 
                                        src={related.image} 
                                        alt="Related inspiration"
                                        width={600}
                                        height={800}
                                        className="w-full h-auto object-cover" 
                                        data-ai-hint={related.hint}
                                    />
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
