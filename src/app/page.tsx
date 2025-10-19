'use client';

import { Header } from '@/components/Header';
import { HomeClient } from '@/components/HomeClient';


export default function Home() {

  return (
    <div className="bg-background text-foreground w-full">
       <Header />
       <HomeClient />
    </div>
  );
}