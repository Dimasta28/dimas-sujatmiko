
'use client';
import {
  File,
  PlusCircle,
} from 'lucide-react';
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
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';


// Mock data for blog posts, aligned with /inspirations/blog page
const blogPosts = [
    {
        category: 'Real Weddings',
        title: 'Zetira & Raul: Inspirasi Foto Prewedding Adat Minang',
        status: 'Published',
        date: 'Aug 13, 2025',
        views: '71',
    },
    {
        category: 'Wedding Ideas',
        title: 'Balacuik Malapeh Bujang: Tradisi Pelepasan Masa Lajang',
        status: 'Published',
        date: 'Aug 08, 2025',
        views: '15',
    },
     {
        category: 'Wedding Ideas',
        title: 'Top 10 Wedding Color Palettes for 2025',
        status: 'Draft',
        date: 'Aug 01, 2025',
        views: '120',
    },
    {
        category: 'Real Weddings',
        title: 'A Modern Fairytale: Sarah & Tom\'s Downtown Wedding',
        status: 'Published',
        date: 'Jul 28, 2025',
        views: '250',
    }
];

export default function BlogAdminPage() {
  const publishedPosts = blogPosts.filter(p => p.status === 'Published');
  const draftPosts = blogPosts.filter(p => p.status === 'Draft');

  const renderTable = (posts: typeof blogPosts) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead className="hidden md:table-cell">Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden md:table-cell">Date</TableHead>
          <TableHead className="hidden md:table-cell">Views</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.title}>
            <TableCell className="font-medium">
              {post.title}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {post.category}
            </TableCell>
            <TableCell>
              <Badge variant={post.status === 'Published' ? 'default' : 'secondary'}>
                {post.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {post.date}
            </TableCell>
             <TableCell className="hidden md:table-cell">
              {post.views}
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
           <Link href="/admin/blog/categories">
             <Button size="sm" variant="outline" className="h-7 gap-1">
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Manage Categories
                </span>
            </Button>
          </Link>
          <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="h-7 gap-1">
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Add Post
                  </span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                  <DialogTitle>Add New Blog Post</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to create a new blog post.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">
                      Title
                    </Label>
                    <Input id="title" placeholder="Enter post title" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">
                      Category
                    </Label>
                     <Select>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="real-weddings">Real Weddings</SelectItem>
                            <SelectItem value="wedding-ideas">Wedding Ideas</SelectItem>
                            <SelectItem value="pre-weddings">Pre-Weddings</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                   <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="image-url" className="text-right">
                      Image URL
                    </Label>
                    <Input id="image-url" placeholder="https://example.com/image.jpg" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-start gap-4">
                    <Label htmlFor="content" className="text-right pt-2">
                      Content
                    </Label>
                    <Textarea id="content" placeholder="Write your blog post content here..." className="col-span-3" rows={8}/>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="status" className="text-right">
                      Status
                    </Label>
                     <Select>
                        <SelectTrigger className="col-span-3">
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
                  <Button type="button" variant="outline">Cancel</Button>
                  <Button type="submit">Create Post</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
        </div>
      </div>
      <Card x-chunk="dashboard-06-chunk-0" className="mt-4">
          <CardHeader>
            <CardTitle>Blog Posts</CardTitle>
            <CardDescription>
              Manage your blog articles and content for the inspirations page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TabsContent value="all">
              {renderTable(blogPosts)}
               <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{blogPosts.length}</strong> of <strong>{blogPosts.length}</strong> posts
                </div>
              </CardFooter>
            </TabsContent>
            <TabsContent value="published">
              {renderTable(publishedPosts)}
               <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{publishedPosts.length}</strong> of <strong>{publishedPosts.length}</strong> published posts
                </div>
              </CardFooter>
            </TabsContent>
            <TabsContent value="draft">
              {renderTable(draftPosts)}
               <CardFooter className="px-0 pt-6">
                <div className="text-xs text-muted-foreground">
                  Showing <strong>1-{draftPosts.length}</strong> of <strong>{draftPosts.length}</strong> draft posts
                </div>
              </CardFooter>
            </TabsContent>
          </CardContent>
        </Card>
    </Tabs>
  );
}
