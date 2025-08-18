
'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Trash2, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const allVendorsData: any = {
    'elois-wedding-planner': {
        name: 'Elois Wedding Planner',
        category: 'Wedding Planner',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=100&h=100&fit=crop',
        about: 'Elois Wedding Planner is a passionate team of event professionals dedicated to creating unforgettable wedding experiences. With over 10 years in the industry, we pride ourselves on our meticulous attention to detail, creative designs, and a vast network of trusted vendors. We believe that every couple deserves a unique and stress-free journey to their big day.',
        packages: [
            { name: 'Full Wedding Planning', price: 'IDR 50,000,000', description: 'Complete planning from A to Z, including vendor management, budget, and coordination.' },
            { name: 'Day-Of Coordination', price: 'IDR 15,000,000', description: 'Ensure your wedding day runs smoothly with our professional coordination team.' },
            { name: 'Intimate Wedding Package', price: 'IDR 30,000,000', description: 'Perfect for smaller celebrations up to 50 guests.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1523438943922-386d77334a5d?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&h=600&fit=crop' },
        ],
    },
    'the-ritz-carlton': {
        name: 'The Ritz-Carlton',
        category: 'Venue',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=100&h=100&fit=crop',
        about: 'Experience timeless luxury and legendary service at The Ritz-Carlton, Jakarta. Our magnificent ballrooms and elegant event spaces provide the perfect backdrop for a wedding of any scale. Let our dedicated wedding specialists craft an unforgettable celebration for you.',
        packages: [
            { name: 'Grand Ballroom Wedding', price: 'IDR 500,000,000', description: 'For up to 1000 guests, including buffet, standard decoration, and a complimentary stay in our Bridal Suite.' },
            { name: 'Intimate Celebration', price: 'IDR 150,000,000', description: 'For up to 100 guests in one of our exclusive private rooms.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1518199249738-6f71a2a41738?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1542314831-068cd1dbb5ed?q=80&w=800&h=600&fit=crop' },
        ],
    },
    'axioo-photography': {
        name: 'Axioo Photography',
        category: 'Photographer',
        status: 'Draft',
        avatar: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=100&h=100&fit=crop',
        about: 'Axioo Photography is a collective of photographers, videographers, and storytellers who believe in capturing moments of love in their most authentic form. Our style is a blend of fine art and photojournalism, creating timeless images that you will cherish for a lifetime. We are based in Bali but travel worldwide to capture beautiful stories.',
        packages: [
            { name: 'Pre-Wedding Photoshoot', price: 'IDR 25,000,000', description: 'A full-day photoshoot at up to 3 locations, including 100 edited photos and a premium album.' },
            { name: 'Wedding Day Documentation', price: 'IDR 45,000,000', description: '10 hours of coverage by 2 photographers and 2 videographers, including a cinematic wedding film.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=700&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=600&h=800&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1611062194380-381b1a7f7b76?q=80&w=600&h=900&fit=crop' },
        ],
    },
    'suryanto-decoration': {
        name: 'Suryanto Decoration',
        category: 'Decoration',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=100&h=100&fit=crop',
        about: 'Suryanto Decoration transforms spaces into magical wedding venues. We specialize in creating bespoke themes that reflect your personality, from classic elegance to modern romance. Our team of designers and florists work together to ensure every detail is perfect, creating an unforgettable atmosphere for you and your guests.',
        packages: [
            { name: 'Classic Elegance Package', price: 'IDR 80,000,000', description: 'Full venue decoration with a classic and timeless theme, including stage, aisle, and table centerpieces.' },
            { name: 'Modern Romance Package', price: 'IDR 120,000,000', description: 'A chic and modern decor setup with custom lighting and premium floral arrangements.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&h=800&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=600&h=800&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=750&fit=crop' },
        ],
    },
    'adhika-catering': {
        name: 'Adhika Catering',
        category: 'Catering',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=100&h=100&fit=crop',
        about: 'Adhika Catering offers a culinary experience that will delight your guests. We combine the best ingredients with creative presentation to create a menu that is both delicious and beautiful. From traditional Indonesian cuisine to international flavors, we cater to your every need.',
        packages: [
            { name: 'Buffet Package', price: 'IDR 250,000 /pax', description: 'Minimum 100 pax. Includes 5 main courses, 2 appetizers, 2 desserts, and beverages.' },
            { name: 'Food Stall Package', price: 'IDR 50,000,000', description: 'Includes 5 food stalls with a capacity of 100 portions each.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&h=600&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1627888639599-2543bbc651c3?q=80&w=800&h=600&fit=crop' },
        ],
    },
    'the-wedding-gown': {
        name: 'The Wedding Gown',
        category: 'Dress & Attire',
        status: 'Draft',
        avatar: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=100&h=100&fit=crop',
        about: 'Find the dress of your dreams at The Wedding Gown. We offer a curated collection of designer gowns and bespoke services to create a look that is uniquely yours.',
        packages: [
            { name: 'Bridal Gown Rental', price: 'Starts from IDR 10,000,000', description: 'Choose from our collection of stunning designer gowns.' },
            { name: 'Custom Made Gown', price: 'Starts from IDR 30,000,000', description: 'Work with our designer to create a one-of-a-kind wedding dress.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=600&h=400&fit=crop' },
            { src: 'https://images.unsplash.com/photo-1599834562135-b6fc90e642ca?q=80&w=600&h=400&fit=crop' },
        ],
    },
    'bespoke-invitations': {
        name: 'Bespoke Invitations',
        category: 'Invitations',
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=100&h=100&fit=crop',
        about: 'Set the tone for your wedding with beautifully crafted invitations from Bespoke Invitations. We offer a range of designs, from classic to contemporary, all printed on high-quality paper.',
        packages: [
            { name: 'Signature Collection', price: 'IDR 2,500,000 for 100 pcs', description: 'Choose from our ready-to-order designs.' },
            { name: 'Custom Design Suite', price: 'Starts from IDR 5,000,000', description: 'Work with our designer to create a unique invitation suite.' },
        ],
        portfolio: [
            { src: 'https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=600&h=400&fit=crop' },
        ],
    },
};

export default function EditVendorPage() {
  const params = useParams();
  const slug = params.slug as string;
  const vendor = allVendorsData[slug];

  if (!vendor) {
    return <div>Vendor not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl">Edit Vendor: {vendor.name}</h1>
        <p className="text-sm text-muted-foreground">
          Update the vendor details below.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vendor Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Vendor Name</Label>
            <Input id="name" defaultValue={vendor.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select defaultValue={vendor.category}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Wedding Planner">Wedding Planner</SelectItem>
                <SelectItem value="Photographer">Photographer</SelectItem>
                <SelectItem value="Venue">Venue</SelectItem>
                <SelectItem value="Decoration">Decoration</SelectItem>
                <SelectItem value="Catering">Catering</SelectItem>
                <SelectItem value="Dress & Attire">Dress & Attire</SelectItem>
                <SelectItem value="Invitations">Invitations</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select defaultValue={vendor.status}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="space-y-2">
            <Label htmlFor="avatar-url">Avatar URL</Label>
            <Input id="avatar-url" defaultValue={vendor.avatar} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
        </CardHeader>
        <CardContent>
           <Textarea
              id="about"
              defaultValue={vendor.about}
              rows={8}
            />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Packages</CardTitle>
          <CardDescription>Manage the service packages offered by this vendor.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Accordion type="multiple" className="w-full">
                {vendor.packages.map((pkg: any, index: number) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <div className="flex items-center w-full">
                            <AccordionTrigger className="flex-grow">{pkg.name}</AccordionTrigger>
                            <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </div>
                        <AccordionContent>
                             <div className="p-4 border-t space-y-3">
                                <div className="space-y-1">
                                    <Label htmlFor={`pkg-name-${index}`}>Package Name</Label>
                                    <Input id={`pkg-name-${index}`} defaultValue={pkg.name} />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor={`pkg-price-${index}`}>Price</Label>
                                    <Input id={`pkg-price-${index}`} defaultValue={pkg.price} />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor={`pkg-desc-${index}`}>Description</Label>
                                    <Textarea id={`pkg-desc-${index}`} defaultValue={pkg.description} rows={3} />
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                 ))}
            </Accordion>
           <Button variant="outline" className="w-full mt-4">
            <PlusCircle className="mr-2 h-4 w-4" /> Add Package
          </Button>
        </CardContent>
      </Card>

        <Card>
            <CardHeader>
                <CardTitle>Portfolio</CardTitle>
                <CardDescription>Manage the vendor's portfolio images.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {vendor.portfolio.map((img: any, index: number) => (
                         <div key={index} className="relative group">
                            <Image
                                src={img.src}
                                alt={`Portfolio image ${index + 1}`}
                                width={300}
                                height={300}
                                className="rounded-lg object-cover aspect-square"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-lg">
                                <Button variant="destructive" size="icon">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-4 border rounded-lg border-dashed flex flex-col items-center justify-center text-center">
                    <Label htmlFor="add-image-url" className="mb-2">Add new image URL</Label>
                    <Input id="add-image-url" placeholder="https://example.com/image.jpg" className="max-w-md mb-2" />
                    <Button variant="outline">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Image
                    </Button>
                </div>
            </CardContent>
        </Card>

      <div className="flex justify-end gap-2">
         <Link href="/admin/vendors">
            <Button variant="outline">Cancel</Button>
        </Link>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
