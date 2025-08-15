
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

export function Header() {

  return (
    <header className="sticky top-0 z-20 bg-white shadow-sm">
      {/* Desktop Header */}
      <div className="hidden md:block px-4 sm:px-6 lg:px-8">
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
      <div className="md:hidden px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-primary">
              Bridestory
            </Link>
          </div>
          <div className="flex items-center">
             <div className="flex items-center space-x-2">
                <Search className="text-gray-600 cursor-pointer" />
                <ShoppingBag className="text-gray-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
