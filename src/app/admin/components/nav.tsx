
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Newspaper, Heart, Package, Users, Image as ImageIcon, Store as StoreIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
    { href: '/admin/blog', label: 'Blog', icon: Newspaper },
    { href: '/admin/inspirations', label: 'Inspirations', icon: Heart },
    { href: '/admin/packages', label: 'Packages', icon: Package },
    { href: '/admin/store', label: 'Store', icon: StoreIcon },
    { href: '/admin/vendors', label: 'Vendors', icon: Users },
];

export function AdminNav() {
    const pathname = usePathname();

    return (
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, label, icon: Icon }) => (
                <Link
                    key={label}
                    href={href}
                    className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                        { 'bg-muted text-primary': pathname === href }
                    )}
                >
                    <Icon className="h-4 w-4" />
                    {label}
                </Link>
            ))}
        </nav>
    );
}
