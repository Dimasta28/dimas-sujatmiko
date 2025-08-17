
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

// Mock data for banners
const banners = [
  {
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=720&h=300&fit=crop',
    title: 'Bride Deals',
    page: 'Home, Store, Inspirations',
    status: 'Active',
    hint: 'wedding deals',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=720&h=300&fit=crop',
    title: 'Bride Market',
    page: 'Home, Store, Inspirations',
    status: 'Active',
    hint: 'wedding exhibition',
  },
  {
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=720&h=300&fit=crop',
    title: 'Hilda by Bride',
    page: 'Home, Store, Inspirations',
    status: 'Draft',
    hint: 'wedding planning',
  },
];

export default function BannersPage() {
  return (
    <Tabs defaultValue="all">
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
              Add Banner
            </span>
          </Button>
        </div>
      </div>
      <TabsContent value="all">
        <Card x-chunk="dashboard-06-chunk-0">
          <CardHeader>
            <CardTitle>Banners</CardTitle>
            <CardDescription>
              Manage your promotional banners and hero images.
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
                    Displayed on
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {banners.map((banner) => (
                  <TableRow key={banner.title}>
                    <TableCell className="hidden sm:table-cell">
                      <Image
                        alt={banner.title}
                        className="aspect-[12/5] rounded-md object-cover"
                        height="300"
                        src={banner.image}
                        width="720"
                        data-ai-hint={banner.hint}
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {banner.title}
                    </TableCell>
                    <TableCell>
                      <Badge variant={banner.status === 'Active' ? 'default' : 'secondary'}>
                        {banner.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {banner.page}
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
              Showing <strong>1-3</strong> of <strong>3</strong> banners
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
