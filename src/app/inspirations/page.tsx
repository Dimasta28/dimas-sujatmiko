
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User } from 'lucide-react';
import Image from 'next/image';

const inspirations = [
    { image: 'https://placehold.co/400x600.png', hint: 'wedding theme' },
    { image: 'https://placehold.co/400x600.png', hint: 'wedding bouquet' },
    { image: 'https://placehold.co/400x600.png', hint: 'wedding cake' },
    { image: 'https://placehold.co/400x600.png', hint: 'wedding invitation' },
    { image: 'https://placehold.co/400x600.png', hint: 'outdoor wedding' },
    { image: 'https://placehold.co/400x600.png', hint: 'beach wedding' },
];

export default function InspirationsPage() {
  return (
    <div className="bg-white text-gray-800 font-sans min-h-screen pb-20">
        <header className="p-4">
            <h1 className="text-xl font-bold text-center">Inspirations</h1>
        </header>
        <main className="p-4">
            <div className="columns-2 gap-4">
                {inspirations.map((inspiration, index) => (
                    <Image key={index} src={inspiration.image} alt="Inspiration" width={400} height={600} className="w-full h-auto mb-4 rounded-lg" data-ai-hint={inspiration.hint} />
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
            <Link href="/store" className="flex flex-col items-center text-gray-500">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-pink-500">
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
