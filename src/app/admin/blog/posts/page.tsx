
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
          <Link href="/admin/blog/posts/new">
            <Button size="sm" className="h-7 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Post
              </span>
            </Button>
          </Link>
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
