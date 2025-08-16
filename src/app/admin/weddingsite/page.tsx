
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function WeddingSiteAdminPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold md:text-2xl">Manage Wedding Site</h1>
                <p className="text-sm text-muted-foreground">
                    Update the content for your public wedding site here.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Hero Section</CardTitle>
                    <CardDescription>
                        Set the main details that appear at the top of the page.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="couple-names">Couple's Names (e.g., Olivia & Liam)</Label>
                        <Input id="couple-names" defaultValue="Olivia & Liam" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="wedding-date">Wedding Date</Label>
                        <Input id="wedding-date" defaultValue="October 26, 2025" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="hero-image">Hero Image URL</Label>
                        <Input id="hero-image" defaultValue="https://images.unsplash.com/photo-1457439057-a12da2189b65?q=80&w=1920&h=1080&fit=crop" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Our Story</CardTitle>
                    <CardDescription>
                       Share your story with your guests.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="story-image">Story Image URL</Label>
                        <Input id="story-image" defaultValue="https://images.unsplash.com/photo-1542742582-419a7c469b43?q=80&w=800&h=600&fit=crop" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="story-content">Your Story</Label>
                        <Textarea 
                            id="story-content"
                            rows={6}
                            defaultValue="Our journey began on a rainy Tuesday at a small coffee shop downtown. What started as a simple conversation about classic literature soon blossomed into a connection neither of us expected. Through shared dreams, endless laughter, and supporting each other through life's ups and downs, we found our forever in one another." 
                        />
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Event Details</CardTitle>
                    <CardDescription>
                       Provide the when and where for your events.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4 p-4 border rounded-lg">
                        <h3 className="font-semibold">Ceremony</h3>
                        <div className="space-y-2">
                            <Label>Venue Name</Label>
                            <Input defaultValue="The Garden Pavilion" />
                        </div>
                        <div className="space-y-2">
                            <Label>Address</Label>
                            <Input defaultValue="123 Floral Lane, Meadowville" />
                        </div>
                         <div className="space-y-2">
                            <Label>Time</Label>
                            <Input defaultValue="3:00 PM" />
                        </div>
                    </div>
                     <div className="space-y-4 p-4 border rounded-lg">
                        <h3 className="font-semibold">Reception</h3>
                        <div className="space-y-2">
                            <Label>Venue Name</Label>
                            <Input defaultValue="The Grand Ballroom" />
                        </div>
                        <div className="space-y-2">
                            <Label>Address</Label>
                            <Input defaultValue="456 Celebration Ave, Meadowville" />
                        </div>
                         <div className="space-y-2">
                            <Label>Time</Label>
                            <Input defaultValue="5:00 PM" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
                <Button variant="outline">Discard</Button>
                <Button>Save Changes</Button>
            </div>
        </div>
    );
}
