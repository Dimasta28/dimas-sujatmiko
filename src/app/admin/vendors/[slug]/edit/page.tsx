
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
    // Add other vendors' full data here to make them editable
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
          {vendor.packages.map((pkg: any, index: number) => (
            <div key={index} className="p-4 border rounded-lg space-y-3 relative">
                 <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6">
                    <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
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
          ))}
           <Button variant="outline" className="w-full">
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
