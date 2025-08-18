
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
import Link from 'next/link';
import { useParams } from 'next/navigation';

const allPackagesData: any = {
    'all-in-premium-package': {
        name: 'All In Premium Package',
        status: 'Active',
        price: '332500000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        stock: 5,
        category: 'Wedding Package',
    },
    'luxury-beach-wedding': {
        name: 'Luxury Beach Wedding',
        status: 'Draft',
        price: '475000000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        stock: 2,
        category: 'Wedding Package',
    },
    'garden-party-intimate': {
        name: 'Garden Party Intimate',
        status: 'Active',
        price: '110000000',
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        stock: 8,
        category: 'Wedding Package',
    },
};


export default function EditPackagePage() {
  const params = useParams();
  const slug = params.slug as string;
  const packageData = allPackagesData[slug];

  if (!packageData) {
    return <div>Package not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl">Edit Package: {packageData.name}</h1>
        <p className="text-sm text-muted-foreground">
          Update the package details below.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Package Details</CardTitle>
          <CardDescription>
            Provide the main details for this wedding package.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Package Name</Label>
            <Input id="name" defaultValue={packageData.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image-url">Image URL</Label>
            <Input id="image-url" defaultValue={packageData.image} />
          </div>
           <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="price">Price (IDR)</Label>
                    <Input id="price" type="number" defaultValue={packageData.price} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input id="stock" type="number" defaultValue={packageData.stock} />
                </div>
           </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select defaultValue={packageData.status}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
         <Link href="/admin/packages">
            <Button variant="outline">Cancel</Button>
        </Link>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}

