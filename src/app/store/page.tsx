
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const products = [
    { name: 'Elegant Wedding Gown', price: 'IDR 25,000,000', image: 'https://placehold.co/400x600.png', hint: 'wedding gown' },
    { name: 'Classic Tuxedo', price: 'IDR 8,000,000', image: 'https://placehold.co/400x600.png', hint: 'tuxedo' },
    { name: 'Diamond Wedding Ring', price: 'IDR 50,000,000', image: 'https://placehold.co/400x600.png', hint: 'wedding ring' },
    { name: 'Floral Bridesmaid Dress', price: 'IDR 2,000,000', image: 'https://placehold.co/400x600.png', hint: 'bridesmaid dress' },
]

export default function StorePage() {
  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen pb-20">
        <header className="p-4">
            <h1 className="text-xl font-bold text-center">Store</h1>
        </header>
        <main className="p-4">
            <div className="grid grid-cols-2 gap-4">
                {products.map((product, index) => (
                    <Card key={index}>
                        <Image src={product.image} alt={product.name} width={400} height={600} className="w-full object-cover" data-ai-hint={product.hint} />
                        <CardContent className="p-2">
                            <h3 className="text-sm font-semibold truncate">{product.name}</h3>
                            <p className="text-sm">{product.price}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
          <div className="flex justify-around py-2">
            <Link href="/" className="flex flex-col items-center text-gray-500">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-gray-500">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-pink-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-gray-500">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-gray-500">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
    </div>
  );
}
