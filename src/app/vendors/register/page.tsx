
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { ArrowLeft } from 'lucide-react';

export default function VendorRegisterPage() {
  return (
    <div className="bg-secondary/30 min-h-screen">
      <Header />
      <div className="container mx-auto flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-lg space-y-6">
          <div className="text-center">
             <Link href="/" className="md:hidden absolute left-4 top-20">
                <ArrowLeft />
            </Link>
            <h1 className="text-3xl font-bold">Become a WOKU Vendor</h1>
            <p className="text-muted-foreground">
              Join our community of talented wedding professionals.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Create Your Account</CardTitle>
              <CardDescription>
                Fill out the form below to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="business-name">Business Name</Label>
                <Input id="business-name" placeholder="e.g., Axioo Photography" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your business category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planner">Wedding Planner</SelectItem>
                    <SelectItem value="photographer">Photographer</SelectItem>
                    <SelectItem value="venue">Venue</SelectItem>
                    <SelectItem value="decoration">Decoration</SelectItem>
                    <SelectItem value="catering">Catering</SelectItem>
                    <SelectItem value="dress-attire">Dress & Attire</SelectItem>
                    <SelectItem value="invitations">Invitations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
              <Button className="w-full">Create Account</Button>
            </CardContent>
          </Card>
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="#" className="text-primary hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
