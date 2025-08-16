
'use client';
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User, Settings, Shield, Bell, LogOut, ChevronRight, Palette, List, ListChecks } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/Header';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

export default function ProfilePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <div>
        <header className="p-2 text-center sticky top-0 bg-background z-10 shadow-sm md:py-4 md:hidden">
        </header>
        <main className="p-4 md:flex md:gap-8 md:mt-8">
            <div className="flex flex-col items-center md:w-1/3 md:border-r md:pr-8">
                <Avatar className="w-24 h-24 mb-2">
                    <AvatarImage src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&h=100&fit=crop" alt="User" data-ai-hint="profile picture" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <h2 className="text-lg font-semibold">Jane Doe</h2>
                <p className="text-sm text-muted-foreground">janedoe@example.com</p>
                <Button variant="outline" className="mt-4">Edit Profile</Button>
            </div>
            
            <div className="mt-8 space-y-2 md:mt-0 md:w-2/3">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer">
                    <div className="flex items-center">
                        <Settings size={20} className="mr-3" />
                        <span>Account Settings</span>
                    </div>
                    <ChevronRight size={20} className="text-muted-foreground" />
                </div>
                <Separator />
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer">
                    <div className="flex items-center">
                        <List size={20} className="mr-3" />
                        <span>My Order</span>
                    </div>
                    <ChevronRight size={20} className="text-muted-foreground" />
                </div>
                <Separator />
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer">
                    <div className="flex items-center">
                        <Bell size={20} className="mr-3" />
                        <span>Notifications</span>
                    </div>
                    <ChevronRight size={20} className="text-muted-foreground" />
                </div>
                 <Separator />
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer">
                    <div className="flex items-center">
                        <Shield size={20} className="mr-3" />
                        <span>Privacy & Security</span>
                    </div>
                    <ChevronRight size={20} className="text-muted-foreground" />
                </div>
                 <Separator />
                 <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer">
                    <div className="flex items-center">
                        <Palette size={20} className="mr-3" />
                        <span>Appearance</span>
                    </div>
                    <ThemeSwitcher />
                </div>
                 <Separator />
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent text-red-500 cursor-pointer">
                    <div className="flex items-center">
                        <LogOut size={20} className="mr-3" />
                        <span>Logout</span>
                    </div>
                </div>
            </div>

        </main>
      </div>

      <div className="pb-20 md:pb-0">
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
          <div className="flex justify-around py-2">
            <Link href="/" className="flex flex-col items-center text-muted-foreground">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-muted-foreground">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-muted-foreground">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/checklist" className="flex flex-col items-center text-muted-foreground">
              <ListChecks size={24} />
              <span className="text-xs mt-1">Checklist</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-primary">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
