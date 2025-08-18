
'use client';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useState } from 'react';
import { doc, setDoc, serverTimestamp, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

async function addVendorRegistration(data: { businessName: string; category: string; email: string; phone: string; }) {
  const newRegistrationRef = doc(collection(db, "vendor_registrations"));
  await setDoc(newRegistrationRef, {
    ...data,
    createdAt: serverTimestamp(),
    status: 'pending',
  });
}

export default function VendorRegistrationForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const myWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !category || !email || !phone) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Save to Firestore
      await addVendorRegistration({ businessName, category, email, phone });

      // Prepare WhatsApp message
      const message = encodeURIComponent(
        `New Vendor Registration:\n\nBusiness Name: ${businessName}\nCategory: ${category}\nEmail: ${email}\nPhone: ${phone}`
      );
      const whatsappUrl = `https://wa.me/${myWhatsAppNumber}?text=${message}`;

      // Show success toast and redirect
      toast({
        title: "Registration Sent!",
        description: "We've received your registration and will redirect you to WhatsApp.",
      });

      // Redirect to WhatsApp
      window.open(whatsappUrl, '_blank');
      
      setOpen(false); // Close the dialog

    } catch (error) {
      console.error("Error submitting registration:", error);
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Become a WOKU Vendor</DialogTitle>
        <DialogDescription>
          Join our community of talented wedding professionals. Fill out the form below to get started.
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4 py-4">
        <div className="space-y-2">
          <Label htmlFor="business-name">Business Name</Label>
          <Input id="business-name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g., Axioo Photography" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select onValueChange={setCategory} value={category} required>
            <SelectTrigger>
              <SelectValue placeholder="Select your business category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Wedding Planner">Wedding Planner</SelectItem>
              <SelectItem value="Photographer">Photographer</SelectItem>
              <SelectItem value="Venue">Venue</SelectItem>
              <SelectItem value="Decoration">Decoration</SelectItem>
              <SelectItem value="Catering">Catering</SelectItem>
              <SelectItem value="Dress & Attire">Dress & Attire</SelectItem>
              <SelectItem value="Invitations">Invitations</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">WhatsApp Number</Label>
          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g., 6281234567890" required />
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Register and Contact via WhatsApp'}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}
