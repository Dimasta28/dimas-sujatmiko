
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

const allProductsData: any = {
    'all-in-premium-package': { 
        name: 'All In Premium Package', 
        slug: 'all-in-premium-package',
        status: 'Active',
        originalPrice: '350000000',
        price: '332500000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        stock: 5,
        category: 'Wedding Package',
        description: 'A comprehensive package for a grand wedding celebration. Includes venue, catering for 500 pax, premium decoration, entertainment, and full WO services.'
    },
    'java-paragon-hotel': { 
        name: 'Java Paragon Hotel', 
        slug: 'java-paragon-hotel',
        status: 'Active',
        originalPrice: '151350000',
        price: '143782500', 
        image: 'https://images.unsplash.com/photo-1518199249738-6f71a2a41738?q=80&w=400&h=400&fit=crop',
        stock: 10,
        category: 'Venue',
        description: 'Host your wedding at the luxurious Java Paragon Hotel. This package includes ballroom rental, buffet for 300 pax, and a complimentary one-night stay.'
    },
    'luxury-beach-wedding': { 
        name: 'Luxury Beach Wedding', 
        slug: 'luxury-beach-wedding',
        status: 'Draft',
        price: '475000000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        stock: 2,
        category: 'Wedding Package',
        description: 'An exclusive beach wedding package in Bali for an unforgettable experience. Includes private villa, catering for 100 pax, and international DJ.'
    },
    'garden-party-intimate': { 
        name: 'Garden Party Intimate', 
        slug: 'garden-party-intimate',
        status: 'Active',
        price: '110000000', 
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        stock: 8,
        category: 'Wedding Package',
        description: 'Create a beautiful and intimate garden wedding party for up to 50 guests. Includes rustic decoration, canapes, and acoustic band.'
    },
    'classic-ballroom-grand': { 
        name: 'Classic Ballroom Grand', 
        slug: 'classic-ballroom-grand',
        status: 'Archived',
        price: '235000000', 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=400&h=400&fit=crop', 
        stock: 0,
        category: 'Venue',
        description: 'A classic and grand ballroom package for a timeless wedding celebration. Suitable for up to 800 guests.'
    },
};

const categories = ['Wedding Package', 'Venue', 'Photography', 'Catering'];

export default function EditProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = allProductsData[slug];

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl">Edit Product</h1>
        <p className="text-sm text-muted-foreground">
          Update the details for {product.name}.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
          <CardDescription>
            Manage the product information, pricing, and status.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" defaultValue={product.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select defaultValue={product.category}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" defaultValue={product.description} rows={5} />
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="original-price">Original Price</Label>
                    <Input id="original-price" defaultValue={product.originalPrice} type="number" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="price">Discounted Price</Label>
                    <Input id="price" defaultValue={product.price} type="number" />
                </div>
            </div>
           <div className="space-y-2">
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" defaultValue={product.stock} type="number" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="image-url">Image URL</Label>
                <Input id="image-url" defaultValue={product.image} />
            </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select defaultValue={product.status}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
         <Link href="/admin/store">
            <Button variant="outline">Cancel</Button>
        </Link>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
