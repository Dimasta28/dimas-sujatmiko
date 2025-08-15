"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail } from 'lucide-react';
import { FlowerIcon } from '@/components/icons';

const Invitation = () => {
  const [details, setDetails] = useState({
    groomName: 'Alexander',
    brideName: 'Sophia',
    date: 'Saturday, June 15, 2025',
    time: '4:00 PM',
    venue: 'The Grand Ballroom',
    address: '123 Elegance St, Celebration City',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  return (
    <Card className="w-full max-w-5xl mx-auto shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 bg-card-foreground/5 p-4">
        <Mail className="h-6 w-6 text-primary" />
        <CardTitle className="font-headline text-2xl">Invitation Generator</CardTitle>
      </CardHeader>
      <CardContent className="p-6 grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-headline text-lg font-semibold">Enter Invitation Details</h3>
          <div>
            <Label htmlFor="brideName">Bride's Name</Label>
            <Input id="brideName" name="brideName" value={details.brideName} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="groomName">Groom's Name</Label>
            <Input id="groomName" name="groomName" value={details.groomName} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" value={details.date} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="time">Time</Label>
            <Input id="time" name="time" value={details.time} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="venue">Venue</Label>
            <Input id="venue" name="venue" value={details.venue} onChange={handleChange} />
          </div>
           <div>
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" value={details.address} onChange={handleChange} />
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="bg-white w-full max-w-md aspect-[5/7] p-6 shadow-2xl rounded-lg flex flex-col items-center justify-between text-center relative overflow-hidden border-2 border-accent/50">
            <FlowerIcon className="absolute -top-8 -left-8 text-accent/20 w-32 h-32" />
            <FlowerIcon className="absolute -bottom-8 -right-8 text-accent/20 w-32 h-32" />
            
            <div className="z-10">
              <p className="font-headline text-lg text-muted-foreground tracking-wider">Together with their families</p>
              <h2 className="font-headline text-4xl md:text-5xl font-bold my-4 text-primary">
                {details.brideName}
                <span className="text-2xl md:text-3xl mx-2">&</span>
                {details.groomName}
              </h2>
              <p className="font-headline text-lg text-muted-foreground tracking-wider">request the pleasure of your company at their wedding</p>
            </div>
            
            <div className="z-10">
              <p className="font-body text-lg font-semibold">{details.date}</p>
              <p className="font-body text-md text-muted-foreground">at {details.time}</p>
              <p className="font-body text-lg font-semibold mt-2">{details.venue}</p>
              <p className="font-body text-md text-muted-foreground">{details.address}</p>
            </div>
             <p className="font-headline text-sm text-muted-foreground/80 tracking-widest z-10">RECEPTION TO FOLLOW</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Invitation;
