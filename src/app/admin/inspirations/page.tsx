
'use client';
import {
  File,
  PlusCircle,
} from 'lucide-react';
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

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
          <Button size="sm" className="h-7 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Inspiration
            </span>
          </Button>
        </div>
      </div>
      <TabsContent value="all">
        <Card x-chunk="dashboard-06-chunk-0">
          <CardHeader>
            <CardTitle>Inspirations</CardTitle>
            <CardDescription>
              Manage your inspiration content.
            </CardDescription>
          </CardHeader>
          <CardContent>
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
                {inspirations.map((item) => (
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
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Showing <strong>1-{inspirations.length}</strong> of <strong>{inspirations.length}</strong> inspirations
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
