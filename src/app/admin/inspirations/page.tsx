
'use client';
import {
  File,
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

// Mock data for inspirations
const inspirations = [
  {
    image: 'https://images.unsplash.com/photo-1597864837533-524ac192515b?q=80&w=600&h=400&fit=crop',
    title: 'Prewedding Adat Minang',
    category: 'Real Weddings',
    status: 'Published',
  },
  {
    image: 'https://images.unsplash.com/photo-1542042161-d19331191071?q=80&w=600&h=400&fit=crop',
    title: 'Pernikahan Nuansa Maroon',
    category: 'Real Weddings',
    status: 'Published',
  },
  {
    image: 'https://images.unsplash.com/photo-1542844827-068d13233b22?q=80&w=600&h=400&fit=crop',
    title: 'Prewedding Konsep Nusantara',
    category: 'Pre-Weddings',
    status: 'Draft',
  },
];

export default function InspirationsAdminPage() {
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);

  const publishedInspirations = inspirations.filter(i => i.status === 'Published');
  const draftInspirations = inspirations.filter(i => i.status === 'Draft');

  const renderTable = (items: typeof inspirations) => (
     <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="hidden w-[100px] sm:table-cell">
            <span className="sr-only">Image</span>
          </TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden md:table-cell">
            Category
          </TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.title}>
            <TableCell className="hidden sm:table-cell">
              <Image
                alt={item.title}
                className="aspect-video rounded-md object-cover"
                height="64"
                src={item.image}
                width="114"
                data-ai-hint="inspiration image"
              />
            </TableCell>
            <TableCell className="font-medium">
              {item.title}
            </TableCell>
            <TableCell>
              <Badge variant={item.status === 'Published' ? 'default' : 'secondary'}>
                {item.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {item.category}
            </TableCell>
            <TableCell>
               <Button size="sm" variant="outline">Edit</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-7 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Link href="/admin/inspirations/categories">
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
                  Add Inspiration
                </span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Inspiration</DialogTitle>
                <DialogDescription>
                  Fill in the details below to add a new inspiration item.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Enter inspiration title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="real-weddings">Real Weddings</SelectItem>
                      <SelectItem value="wedding-ideas">Wedding Ideas</SelectItem>
                      <SelectItem value="pre-weddings">Pre-Weddings</SelectItem>
                       <SelectItem value="decorations">Decorations</SelectItem>
                      <SelectItem value="venues">Venues</SelectItem>
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="published">Published</SelectItem>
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
      <Card x-chunk="dashboard-06-chunk-0" className="mt-4">
        <CardHeader>
          <CardTitle>Inspirations</CardTitle>
          <CardDescription>
            Manage your inspiration content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TabsContent value="all">
            {renderTable(inspirations)}
            <CardFooter className="px-0 pt-6">
              <div className="text-xs text-muted-foreground">
                Showing <strong>1-{inspirations.length}</strong> of <strong>{inspirations.length}</strong> inspirations
              </div>
            </CardFooter>
          </TabsContent>
          <TabsContent value="published">
             {renderTable(publishedInspirations)}
             <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{publishedInspirations.length}</strong> of <strong>{publishedInspirations.length}</strong> published inspirations
                </div>
              </CardFooter>
          </TabsContent>
          <TabsContent value="draft">
             {renderTable(draftInspirations)}
              <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{draftInspirations.length}</strong> of <strong>{draftInspirations.length}</strong> draft inspirations
                </div>
              </CardFooter>
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}
