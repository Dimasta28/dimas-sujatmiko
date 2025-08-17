
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ChevronRight, MessageCircle, Heart as HeartIcon, Twitter, Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const allArticlesData = {
    'zetira-raul-prewedding': {
        slug: 'zetira-raul-prewedding',
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang di Rumah Makan Padang',
        date: 'Aug 13, 2025',
        author: 'WOKU Editorial',
        authorImage: 'https://images.unsplash.com/photo-1557053910-d9eadeed1c58?q=80&w=100&h=100&fit=crop',
        views: '71 views',
        image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=1200&h=800&fit=crop',
        hint: 'traditional prewedding photoshoot',
        content: [
            "Ketika cinta dan budaya bertemu, seperti sesi foto prewedding dari pasangan Zetira dan Raul. Mengangkat Adat Minang sebagai tema utama, mereka berhasil menciptakan potret-potret yang tak hanya indah secara visual, tetapi juga kaya akan makna.",
            "Berlokasi di sebuah rumah makan Padang dengan arsitektur otentik, setiap sudut menjadi latar yang sempurna. Zetira tampil anggun dalam balutan busana adat Minang yang megah, lengkap dengan suntiang yang menghiasi kepalanya. Raul, dengan gagahnya, mendampingi dalam pakaian senada. Chemistry keduanya terpancar kuat, memperlihatkan kebahagiaan dan kebanggaan akan warisan budaya mereka.",
            "Konsep ini membuktikan bahwa prewedding tidak harus selalu dilakukan di lokasi-lokasi wisata yang mainstream. Dengan sentuhan kreativitas, tempat-tempat sederhana seperti rumah makan pun bisa disulap menjadi studio foto yang berkarakter. Ini adalah inspirasi bagi pasangan yang ingin mengabadikan cinta mereka dengan cara yang unik dan personal, sekaligus melestarikan kekayaan budaya Indonesia."
        ]
    },
};

const relatedArticles = [
    {
        slug: 'balacuik-malapeh-bujang',
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang...',
        image: 'https://images.unsplash.com/photo-1522057313587-8452467b2a59?q=80&w=300&h=200&fit=crop',
        hint: 'wedding tradition ceremony',
    },
    {
        slug: 'narrel-tristan-prewedding',
        category: 'Pre-Weddings',
        title: 'Narrel & Tristan: Inspirasi Prewedding dengan Konsep Nusantara',
        image: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=300&h=200&fit=crop',
        hint: 'couple prewedding nusantara',
    },
    {
        slug: 'sarah-tom-modern-wedding',
        category: 'Real Weddings',
        title: 'A Modern Fairytale: Sarah & Tom\'s Downtown Wedding',
        image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=300&h=200&fit=crop',
        hint: 'modern city wedding',
    }
];


export default function BlogDetailPage() {
    const params = useParams();
    const articleSlug = params.slug as keyof typeof allArticlesData;
    const article = allArticlesData[articleSlug];

    if (!article) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p>Article not found.</p>
            </div>
        );
    }

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Header />
            <header className="sticky top-0 z-10 bg-background flex items-center p-3 shadow-sm md:hidden">
                <Link href="/inspirations/blog">
                    <ArrowLeft className="cursor-pointer" />
                </Link>
                <h1 className="text-lg font-semibold mx-auto truncate px-4">{article.title}</h1>
                <div className="w-6"/>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="hidden md:flex items-center text-sm text-muted-foreground mb-4">
                    <Link href="/inspirations" className="hover:text-primary">Inspirations</Link>
                    <ChevronRight size={16} className="mx-1" />
                    <Link href="/inspirations/blog" className="hover:text-primary">Blog</Link>
                    <ChevronRight size={16} className="mx-1" />
                    <span className="text-foreground truncate max-w-xs">{article.title}</span>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <article className="lg:col-span-3">
                        <div className="mb-4">
                            <p className="text-primary font-semibold text-sm">{article.category}</p>
                            <h1 className="text-3xl md:text-4xl font-bold mt-1">{article.title}</h1>
                        </div>

                        <div className="flex items-center space-x-4 mb-6 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={article.authorImage} alt={article.author} data-ai-hint="author portrait" />
                                    <AvatarFallback>{article.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{article.author}</span>
                            </div>
                            <Separator orientation="vertical" className="h-5" />
                            <span>{article.date}</span>
                        </div>

                        <Card className="overflow-hidden rounded-lg shadow-lg mb-8">
                            <Image
                                src={article.image}
                                alt={article.title}
                                width={1200}
                                height={600}
                                className="w-full h-auto object-cover"
                                data-ai-hint={article.hint}
                                priority
                            />
                        </Card>
                        
                        <div className="prose max-w-none text-foreground/80 space-y-6">
                            {article.content.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        <Separator className="my-8" />
                        
                        <div className="flex justify-between items-center">
                            <div className="flex space-x-2">
                                <Button variant="outline" size="icon"><Twitter size={18} /></Button>
                                <Button variant="outline" size="icon"><Facebook size={18} /></Button>
                                <Button variant="outline" size="icon"><MessageCircle size={18} /></Button>
                            </div>
                             <Button variant="outline"><HeartIcon size={18} className="mr-2" /> Like</Button>
                        </div>
                    </article>

                    <aside className="lg:col-span-1 space-y-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">Artikel Terkait</h3>
                             <div className="space-y-4">
                                {relatedArticles.map((relatedArticle, index) => (
                                    <Link key={index} href={`/inspirations/blog/${relatedArticle.slug}`}>
                                        <Card className="overflow-hidden rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                                           <CardContent className="p-0 flex">
                                               <div className="w-1/3">
                                                <Image src={relatedArticle.image} alt={relatedArticle.title} width={150} height={100} className="object-cover h-full w-full" data-ai-hint={relatedArticle.hint}/>
                                               </div>
                                               <div className="p-3 w-2/3 bg-card">
                                                    <p className="text-xs text-muted-foreground">{relatedArticle.category}</p>
                                                    <h4 className="text-sm font-semibold leading-tight mt-1">{relatedArticle.title}</h4>
                                               </div>
                                           </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}

