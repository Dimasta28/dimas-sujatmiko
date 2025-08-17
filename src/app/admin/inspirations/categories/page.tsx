
'use client';
import { PlusCircle } from 'lucide-react';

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

// Mock data for inspiration categories
const categories = [
  {
    name: 'Real Weddings',
    inspirationCount: 2,
    status: 'Active',
  },
  {
    name: 'Wedding Ideas',
    inspirationCount: 1,
    status: 'Active',
  },
  {
    name: 'Pre-Weddings',
    inspirationCount: 1,
    status: 'Active',
  },
  {
    name: 'Decorations',
    inspirationCount: 0,
    status: 'Draft',
  },
  {
    name: 'Venues',
    inspirationCount: 0,
    status: 'Draft',
  },
];

export default function InspirationCategoriesPage() {
  return (
    <>
      <div className="flex items-center">
         <h1 className="text-lg font-semibold md:text-2xl">Inspiration Categories</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" className="h-7 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Category
            </span>
          </Button>
        </div>
      </div>
        <Card x-chunk="dashboard-06-chunk-0" className="mt-6">
          <CardHeader>
            <CardTitle>Inspiration Categories</CardTitle>
            <CardDescription>
              Manage your inspiration categories.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Inspiration Count
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.name}>
                    <TableCell className="font-medium">
                      {category.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant={category.status === 'Active' ? 'default' : 'secondary'}>
                        {category.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {category.inspirationCount}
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
              Showing <strong>1-{categories.length}</strong> of <strong>{categories.length}</strong> categories
            </div>
          </CardFooter>
        </Card>
    </>
  );
}
