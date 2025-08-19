
'use client';
import { Search, ShoppingBag, Bell, ChevronDown, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { usePathname, useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import VendorRegistrationForm from '@/app/vendors/register/VendorRegistrationForm';
import { useState } from 'react';

const topNavLinks = [
  { name: 'Home', href: '/' },
  { name: 'Store', href: '/store' },
  { name: 'Deals', href: '/deals' },
  { name: 'Inspirasi', href: '/inspirations' },
  { name: 'Vendor', href: '/vendors' },
  { name: 'Organizer', href: '/organizer' },
  { name: 'Event', href: '/inspirations/events' },
  { name: 'Blog', href: '/inspirations/blog' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isChecklistPage = pathname === '/checklist';
  const isAllProductsPage = pathname === '/all-products';
  const [isVendorDialogOpwn, setVendorDialogOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-background shadow-sm">
      {/* Desktop Header */}
      <div className="hidden md:block px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 border-b">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-foreground lowercase">
              WOKU
            </Link>
          </div>
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input placeholder="Search" className="pl-10 w-full" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <Dialog open={isVendorDialogOpwn} onOpenChange={setVendorDialogOpen}>
                <DialogTrigger asChild>
                    <Button variant="ghost" className="text-sm font-normal">Menjadi Vendor</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <VendorRegistrationForm setOpen={setVendorDialogOpen}/>
                </DialogContent>
            </Dialog>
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
                    <Link key={link.name} href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                        {link.name}
                    </Link>
                ))}
                 <Link href="/checklist" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    Checklist
                </Link>
            </nav>
            <div className="flex items-center space-x-4">
                 <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Hilda
                </Link>
                 <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Unduh Bride App
                </Link>
                 <Link href="#" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    Promo <span className="ml-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-md">Baru</span>
                </Link>
            </div>
        </div>
      </div>

      {/* Mobile Header */}
      {!isChecklistPage && (
        <div className="md:hidden p-4 sm:px-6 lg:px-8 bg-background border-b">
          <div className="flex items-center gap-4">
              {isAllProductsPage && (
                 <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0 -ml-2">
                    <ArrowLeft className="cursor-pointer" />
                </Button>
              )}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input placeholder="Cari vendor, produk, dan lain-lain" className="pl-10 w-full bg-muted border-muted rounded-full" />
              </div>
              <div className="flex items-center gap-4">
                  <Bell size={24} className="text-muted-foreground" />
                  <ShoppingBag size={24} className="text-muted-foreground" />
              </div>
          </div>
        </div>
      )}
    </header>
  );
}
