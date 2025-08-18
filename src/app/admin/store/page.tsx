
'use client';
import {
  File,
  ListFilter,
  PlusCircle,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';


// Mock data for store products/packages
const allProducts = [
    { 
        name: 'All In Premium Package', 
        slug: 'all-in-premium-package',
        status: 'Active',
        originalPrice: 'IDR 350,000,000',
        price: 'IDR 332,500,000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        stock: 5,
        category: 'Wedding Package',
        description: 'A comprehensive package for a grand wedding celebration. Includes venue, catering for 500 pax, premium decoration, entertainment, and full WO services.'
    },
    { 
        name: 'Java Paragon Hotel', 
        slug: 'java-paragon-hotel',
        status: 'Active',
        originalPrice: 'IDR 151,350,000',
        price: 'IDR 143,782,500', 
        image: 'https://images.unsplash.com/photo-1518199249738-6f71a2a41738?q=80&w=400&h=400&fit=crop',
        stock: 10,
        category: 'Venue',
        description: 'Host your wedding at the luxurious Java Paragon Hotel. This package includes ballroom rental, buffet for 300 pax, and a complimentary one-night stay.'
    },
    { 
        name: 'Luxury Beach Wedding', 
        slug: 'luxury-beach-wedding',
        status: 'Draft',
        price: 'IDR 475,000,000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        stock: 2,
        category: 'Wedding Package',
        description: 'An exclusive beach wedding package in Bali for an unforgettable experience. Includes private villa, catering for 100 pax, and international DJ.'
    },
    { 
        name: 'Garden Party Intimate', 
        slug: 'garden-party-intimate',
        status: 'Active',
        price: 'IDR 110,000,000', 
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        stock: 8,
        category: 'Wedding Package',
        description: 'Create a beautiful and intimate garden wedding party for up to 50 guests. Includes rustic decoration, canapes, and acoustic band.'
    },
    { 
        name: 'Classic Ballroom Grand', 
        slug: 'classic-ballroom-grand',
        status: 'Archived',
        price: 'IDR 235,000,000', 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=400&h=400&fit=crop', 
        stock: 0,
        category: 'Venue',
        description: 'A classic and grand ballroom package for a timeless wedding celebration. Suitable for up to 800 guests.'
    },
];

const categories = ['Wedding Package', 'Venue', 'Photography', 'Catering'];

export default function StoreManagementPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: ['Active', 'Draft', 'Archived'],
    category: ['Wedding Package', 'Venue'],
  });

  const handleStatusFilterChange = (status: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      status: checked ? [...prev.status, status] : prev.status.filter(s => s !== status),
    }));
  };

  const handleCategoryFilterChange = (category: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      category: checked ? [...prev.category, category] : prev.category.filter(c => c !== category),
    }));
  };

  const products = allProducts.filter(product => {
    let tabFilter;
    if (activeTab === 'venue-deals') {
      tabFilter = product.category === 'Venue' && !!product.originalPrice;
    } else {
      tabFilter = activeTab === 'all' || product.status.toLowerCase() === activeTab;
    }
    
    const statusFilter = filters.status.includes(product.status);
    const categoryFilter = filters.category.includes(product.category);
    return tabFilter && statusFilter && categoryFilter;
  });


  return (
    <Tabs defaultValue="all" onValueChange={setActiveTab}>
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
          <TabsTrigger value="venue-deals">Venue Deals</TabsTrigger>
          <TabsTrigger value="archived" className="hidden sm:flex">
            Archived
          </TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 gap-1">
                <ListFilter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem 
                checked={filters.status.includes('Active')}
                onCheckedChange={(checked) => handleStatusFilterChange('Active', checked)}
              >
                Active
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem 
                checked={filters.status.includes('Draft')}
                onCheckedChange={(checked) => handleStatusFilterChange('Draft', checked)}
              >
                Draft
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem 
                checked={filters.status.includes('Archived')}
                onCheckedChange={(checked) => handleStatusFilterChange('Archived', checked)}
              >
                Archived
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {['Wedding Package', 'Venue'].map(category => (
                <DropdownMenuCheckboxItem 
                  key={category}
                  checked={filters.category.includes(category)}
                  onCheckedChange={(checked) => handleCategoryFilterChange(category, checked)}
                >
                  {category}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-7 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Link href="/admin/store/categories">
             <Button size="sm" variant="outline" className="h-7 gap-1">
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Manage Categories
                </span>
            </Button>
          </Link>
          <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="h-7 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Add Product
                </span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new product.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name</Label>
                  <Input id="name" placeholder="Enter product name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => <SelectItem key={cat} value={cat.toLowerCase().replace(' ', '-')}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="original-price">Original Price</Label>
                        <Input id="original-price" placeholder="e.g. 1000000" type="number"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="price">Discounted Price (optional)</Label>
                        <Input id="price" placeholder="e.g. 800000" type="number"/>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="stock">Stock</Label>
                    <Input id="stock" placeholder="e.g. 10" type="number" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="image-url">Image URL</Label>
                    <Input id="image-url" placeholder="https://example.com/image.jpg" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                 <DialogClose asChild>
                    <Button type="button" variant="outline">Cancel</Button>
                  </DialogClose>
                <Button type="submit" onClick={() => setAddDialogOpen(false)}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <TabsContent value={activeTab}>
        <Card x-chunk="dashboard-06-chunk-0">
          <CardHeader>
            <CardTitle>Products</CardTitle>
            <CardDescription>
              Manage your products and view their sales performance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Image</span>
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Price
                  </TableHead>
                   <TableHead className="hidden md:table-cell">
                    Stock
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.name}>
                    <TableCell className="hidden sm:table-cell">
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={product.image}
                        width="64"
                        data-ai-hint="product image"
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {product.name}
                    </TableCell>
                    <TableCell>
                       <Badge variant={
                        product.status === 'Active' ? 'default' : 
                        product.status === 'Draft' ? 'secondary' : 
                        'outline'
                      }>
                        {product.status}
                      </Badge>
                    </TableCell>
                     <TableCell>
                      {product.category}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {product.originalPrice && (
                        <span className="line-through text-muted-foreground mr-2">{product.originalPrice}</span>
                      )}
                      {product.price}
                    </TableCell>
                     <TableCell className="hidden md:table-cell">
                      {product.stock}
                    </TableCell>
                    <TableCell>
                      <Link href={`/admin/store/${product.slug}/edit`}>
                        <Button size="sm" variant="outline">Edit</Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Showing <strong>1-{products.length}</strong> of <strong>{allProducts.length}</strong> products
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
