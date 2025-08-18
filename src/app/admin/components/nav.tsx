
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Newspaper, Heart, Package, Users, Image as ImageIcon, Store as StoreIcon, ChevronDown, Globe, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import React, { useState } from 'react';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
    { 
        label: 'Blog', 
        icon: Newspaper,
        subItems: [
            { href: '/admin/blog/posts', label: 'Posts' },
            { href: '/admin/blog/categories', label: 'Categories' },
        ]
    },
    { 
        label: 'Inspirations', 
        icon: Heart,
        subItems: [
            { href: '/admin/inspirations', label: 'Inspirations' },
            { href: '/admin/inspirations/categories', label: 'Categories' },
        ]
    },
    { href: '/admin/packages', label: 'Packages', icon: Package },
    { 
        label: 'Store', 
        icon: StoreIcon,
        subItems: [
            { href: '/admin/store', label: 'Products' },
            { href: '/admin/store/categories', label: 'Categories' },
        ]
    },
    { 
        label: 'Vendors', 
        icon: Users,
        subItems: [
            { href: '/admin/vendors', label: 'Vendors' },
            { href: '/admin/vendors/categories', label: 'Categories' },
        ]
    },
    { href: '/admin/registrations', label: 'Registrations', icon: UserPlus },
    { href: '/admin/weddingsite', label: 'Wedding Site', icon: Globe },
];

export function AdminNav() {
    const pathname = usePathname();
    const [openCollapsible, setOpenCollapsible] = useState<string | null>(null);
    
    React.useEffect(() => {
        const activeItem = navItems.find(item => {
            if ('subItems' in item && item.subItems) {
                return item.subItems.some(sub => pathname.startsWith(sub.href));
            }
            if ('href' in item && item.href) {
                return pathname.startsWith(item.href);
            }
            return false;
        });
        if (activeItem) {
             if ('subItems' in activeItem && activeItem.subItems) {
                setOpenCollapsible(activeItem.label);
             } else {
                 setOpenCollapsible(null);
             }
        }
    }, [pathname]);


    return (
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map((item) => (
                'subItems' in item && item.subItems ? (
                     <Collapsible key={item.label} open={openCollapsible === item.label} onOpenChange={() => setOpenCollapsible(openCollapsible === item.label ? null : item.label)}>
                        <CollapsibleTrigger className={cn(
                            'flex items-center justify-between w-full gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                             {'bg-muted text-primary': item.subItems && item.subItems.some(sub => pathname.startsWith(sub.href))}
                        )}>
                            <div className="flex items-center gap-3">
                               <item.icon className="h-4 w-4" />
                                {item.label}
                            </div>
                            <ChevronDown className={`h-4 w-4 transform transition-transform ${openCollapsible === item.label ? 'rotate-180' : ''}`} />
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <div className="pl-8 pt-2 space-y-1">
                            {item.subItems.map(subItem => (
                                <Link
                                    key={subItem.label}
                                    href={subItem.href}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                                        { 'bg-muted text-primary': pathname === subItem.href }
                                    )}
                                >
                                    {subItem.label}
                                </Link>
                            ))}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                ) : (
                    <Link
                        key={item.label}
                        href={item.href!}
                        className={cn(
                            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                            { 'bg-muted text-primary': pathname.startsWith(item.href!) && item.href !== '/admin' || pathname === item.href }
                        )}
                    >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                    </Link>
                )
            ))}
        </nav>
    );
}
