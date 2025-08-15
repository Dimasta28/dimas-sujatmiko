"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Users, Plus, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


type Guest = {
  id: number;
  name: string;
};

const GuestList = () => {
  const [guests, setGuests] = useState<Guest[]>([
    { id: 1, name: "Eleanor Vance" },
    { id: 2, name: "Julian Abbott" },
    { id: 3, name: "Beatrice Dubois" },
  ]);
  const [newGuestName, setNewGuestName] = useState('');

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGuestName.trim() === '') return;
    const newGuest = {
      id: Date.now(),
      name: newGuestName.trim(),
    };
    setGuests([...guests, newGuest]);
    setNewGuestName('');
  };
  
  const handleDeleteGuest = (id: number) => {
    setGuests(guests.filter(guest => guest.id !== id));
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 bg-card-foreground/5 p-4">
        <Users className="h-6 w-6 text-primary" />
        <CardTitle className="font-headline text-2xl">Guest List Manager</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleAddGuest} className="flex gap-2 mb-6">
          <Input
            type="text"
            placeholder="Add a new guest..."
            value={newGuestName}
            onChange={(e) => setNewGuestName(e.target.value)}
            className="flex-grow"
            aria-label="New guest name"
          />
          <Button type="submit" aria-label="Add guest">
            <Plus className="h-4 w-4 mr-2" /> Add Guest
          </Button>
        </form>
        <ScrollArea className="h-72 rounded-md border">
          <Table>
            <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {guests.length > 0 ? (
                guests.map((guest) => (
                  <TableRow key={guest.id}>
                    <TableCell className="font-medium">{guest.name}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteGuest(guest.id)} aria-label={`Remove ${guest.name}`}>
                        <Trash2 className="h-4 w-4 text-destructive/70" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="h-24 text-center">
                    No guests added yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
        <div className="text-right mt-4 text-muted-foreground font-bold">
            Total Guests: {guests.length}
        </div>
      </CardContent>
    </Card>
  );
};

export default GuestList;
