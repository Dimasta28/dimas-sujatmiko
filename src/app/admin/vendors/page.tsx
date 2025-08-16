
'use client';
import { PlusCircle } from 'lucide-react';
import Image from 'next/image';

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
    { name: 'Elois Wedding Planner', category: 'Wedding Planner', rating: '5.0', image: 'https://images.unsplash.com/photo-1587825140708-df876a5b28b7?q=80&w=600&h=400&fit=crop', hint: 'wedding planner flatlay', status: 'Active' },
    { name: 'The Ritz-Carlton', category: 'Venue', rating: '4.9', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&h=400&fit=crop', hint: 'luxury hotel ballroom', status: 'Active' },
    { name: 'Axioo Photography', category: 'Photographer', rating: '4.9', image: 'https://images.unsplash.com/photo-1511285560921-4c9262785121?q=80&w=600&h=400&fit=crop', hint: 'wedding photography', status: 'Draft' },
];

export default function VendorsPage() {
  return (
    <>
      <div className="flex items-center">
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" className="h-7 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Vendor
            </span>
          </Button>
        </div>
      </div>
        <Card x-chunk="dashboard-06-chunk-0">
          <CardHeader>
            <CardTitle>Vendor Recommendations</CardTitle>
            <CardDescription>
              Manage your recommended vendors.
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
                        src={vendor.image}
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
                       <Button size="sm" variant="outline">Edit</Button>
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
