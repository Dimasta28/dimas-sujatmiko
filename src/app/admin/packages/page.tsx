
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

// Mock data for wedding packages, similar to store products but filtered for packages
const allPackages = [
    { 
        name: 'All In Premium Package', 
        slug: 'all-in-premium-package',
        status: 'Active',
        price: 'IDR 332,500,000', 
        image: 'https://images.unsplash.com/photo-1595843484218-1121d5a499a2?q=80&w=400&h=400&fit=crop', 
        stock: 5,
        category: 'Wedding Package',
        hint: 'premium wedding package',
    },
    { 
        name: 'Luxury Beach Wedding', 
        slug: 'luxury-beach-wedding',
        status: 'Draft',
        price: 'IDR 475,000,000', 
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=400&h=400&fit=crop', 
        stock: 2,
        category: 'Wedding Package',
        hint: 'luxury beach wedding',
    },
    { 
        name: 'Garden Party Intimate', 
        slug: 'garden-party-intimate',
        status: 'Active',
        price: 'IDR 110,000,000', 
        image: 'https://images.unsplash.com/photo-1565223362142-63321588f170?q=80&w=400&h=400&fit=crop', 
        stock: 8,
        category: 'Wedding Package',
        hint: 'intimate garden party',
    },
];

export default function PackagesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const getFilteredPackages = (status: string) => {
    if (status === 'all') return allPackages;
    return allPackages.filter(p => p.status.toLowerCase() === status);
  };

  const renderTable = (packages: typeof allPackages) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="hidden w-[100px] sm:table-cell">
            <span className="sr-only">Image</span>
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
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
        {packages.map((pkg) => (
          <TableRow key={pkg.name}>
            <TableCell className="hidden sm:table-cell">
              <Image
                alt={pkg.name}
                className="aspect-square rounded-md object-cover"
                height="64"
                src={pkg.image}
                width="64"
                data-ai-hint={pkg.hint}
              />
            </TableCell>
            <TableCell className="font-medium">
              {pkg.name}
            </TableCell>
            <TableCell>
               <Badge variant={
                pkg.status === 'Active' ? 'default' : 
                pkg.status === 'Draft' ? 'secondary' : 
                'outline'
              }>
                {pkg.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {pkg.price}
            </TableCell>
             <TableCell className="hidden md:table-cell">
              {pkg.stock}
            </TableCell>
            <TableCell>
               <Link href={`/admin/packages/${pkg.slug}/edit`}>
                 <Button size="sm" variant="outline">Edit</Button>
               </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <Tabs defaultValue="all" onValueChange={setActiveTab}>
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-7 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Button size="sm" className="h-7 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Package
            </span>
          </Button>
        </div>
      </div>
      <Card x-chunk="dashboard-06-chunk-0" className="mt-4">
        <CardHeader>
          <CardTitle>Wedding Packages</CardTitle>
          <CardDescription>
            Manage your all-in-one wedding packages.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <TabsContent value="all">
            {renderTable(getFilteredPackages('all'))}
            <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{getFilteredPackages('all').length}</strong> of <strong>{allPackages.length}</strong> packages
                </div>
            </CardFooter>
          </TabsContent>
          <TabsContent value="active">
            {renderTable(getFilteredPackages('active'))}
            <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{getFilteredPackages('active').length}</strong> of <strong>{getFilteredPackages('active').length}</strong> active packages
                </div>
            </CardFooter>
          </TabsContent>
          <TabsContent value="draft">
            {renderTable(getFilteredPackages('draft'))}
            <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{getFilteredPackages('draft').length}</strong> of <strong>{getFilteredPackages('draft').length}</strong> draft packages
                </div>
            </CardFooter>
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}
