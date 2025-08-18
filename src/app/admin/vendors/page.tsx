
'use client';
import { PlusCircle } from 'lucide-react';
import Image from 'next/image';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

// Mock data for recommended vendors
const vendors = [
    { name: 'Elois Wedding Planner', slug: 'elois-wedding-planner', category: 'Wedding Planner', status: 'Active', avatar: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=100&h=100&fit=crop', hint: 'wedding planner logo' },
    { name: 'The Ritz-Carlton', slug: 'the-ritz-carlton', category: 'Venue', status: 'Active', avatar: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=100&h=100&fit=crop', hint: 'luxury hotel logo' },
    { name: 'Axioo Photography', slug: 'axioo-photography', category: 'Photographer', status: 'Draft', avatar: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=100&h=100&fit=crop', hint: 'photography studio logo' },
    { name: 'Suryanto Decoration', slug: 'suryanto-decoration', category: 'Decoration', status: 'Active', avatar: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=100&h=100&fit=crop', hint: 'decoration company logo' },
    { name: 'Adhika Catering', slug: 'adhika-catering', category: 'Catering', status: 'Active', avatar: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=100&h=100&fit=crop', hint: 'catering company logo' },
    { name: 'The Wedding Gown', slug: 'the-wedding-gown', category: 'Dress & Attire', status: 'Draft', avatar: 'https://images.unsplash.com/photo-1587348422409-900511a37c86?q=80&w=100&h=100&fit=crop', hint: 'wedding dress boutique logo' },
    { name: 'Bespoke Invitations', slug: 'bespoke-invitations', category: 'Invitations', status: 'Active', avatar: 'https://images.unsplash.com/photo-1586934351379-354c01732eda?q=80&w=100&h=100&fit=crop', hint: 'invitation company logo' },
];

export default function VendorsPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Vendors</h1>
        <div className="ml-auto flex items-center gap-2">
           <Link href="/admin/vendors/categories">
             <Button size="sm" variant="outline" className="h-7 gap-1">
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Manage Categories
                </span>
            </Button>
          </Link>
          <Button size="sm" className="h-7 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Vendor
            </span>
          </Button>
        </div>
      </div>
        <Card x-chunk="dashboard-06-chunk-0" className="mt-6">
          <CardHeader>
            <CardTitle>Vendor Management</CardTitle>
            <CardDescription>
              View and manage all vendors registered on your platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Logo</span>
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendors.map((vendor) => (
                  <TableRow key={vendor.name}>
                    <TableCell className="hidden sm:table-cell">
                       <Image
                        alt={vendor.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={vendor.avatar}
                        width="64"
                        data-ai-hint={vendor.hint}
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {vendor.name}
                    </TableCell>
                    <TableCell>
                      {vendor.category}
                    </TableCell>
                    <TableCell>
                      <Badge variant={vendor.status === 'Active' ? 'default' : 'secondary'}>
                        {vendor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Link href={`/admin/vendors/${vendor.slug}/edit`}>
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
              Showing <strong>1-{vendors.length}</strong> of <strong>{vendors.length}</strong> vendors
            </div>
          </CardFooter>
        </Card>
    </>
  );
}
