
'use client';
import { Search, ShoppingBag, Bell, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const topNavLinks = [
  { name: 'Home', href: '/' },
  { name: 'Store', href: '/store' },
  { name: 'Inspirasi', href: '/inspirations' },
  { name: 'Vendor', href: '/vendors' },
  { name: 'Event', href: '#' },
  { name: 'Blog', href: '/inspirations/blog' },
];

const mobileNavLinks = [
    { name: 'Home', href: '/' },
    { name: 'Vendors', href: '/vendors' },
    { name: 'Store', href: '/store' },
    { name: 'Inspirations', href: '/inspirations' },
    { name: 'Profile', href: '/profile' },
];


export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white shadow-sm">
      {/* Desktop Header */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 border-b">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-gray-800 lowercase">
              bridestory
            </Link>
          </div>
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input placeholder="Search" className="pl-10 w-full" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-sm font-normal">Menjadi Vendor</Button>
            <Button variant="outline" className="text-sm font-normal">Masuk</Button>
            <Button className="text-sm font-normal bg-primary hover:bg-primary/90">Daftar</Button>
            <div className="flex items-center">
              <span className="text-sm">ID</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center h-12">
            <nav className="flex space-x-6">
                {topNavLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-sm text-gray-600 hover:text-primary">
                        {link.name}
                    </Link>
                ))}
                 <Link href="#" className="text-sm text-gray-600 hover:text-primary flex items-center">
                    Wedding Tools <ChevronDown size={16} className="ml-1" />
                </Link>
            </nav>
            <div className="flex items-center space-x-4">
                 <Link href="#" className="text-sm text-gray-600 hover:text-primary">
                    Hilda
                </Link>
                 <Link href="#" className="text-sm text-gray-600 hover:text-primary">
                    Unduh Bridestory App
                </Link>
                 <Link href="#" className="text-sm text-gray-600 hover:text-primary flex items-center">
                    Promo <span className="ml-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-md">Baru</span>
                </Link>
            </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-primary">
              Bridestory
            </Link>
          </div>
          <div className="flex items-center">
             <div className="flex items-center space-x-2 mr-2">
                <Search className="text-gray-600 cursor-pointer" />
                <ShoppingBag className="text-gray-600" />
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {mobileNavLinks.map((link) => (
              <Link key={link.name} href={link.href} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                  {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-5">
                <div className="relative">
                    <Bell className="text-gray-600 cursor-pointer" />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </div>
                 <div className="relative ml-4">
                    <MessageCircle className="text-gray-600 cursor-pointer" />
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
