
'use client';
import { PlusCircle } from 'lucide-react';
import React, { useState } from 'react';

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


// Mock data for vendor categories
const initialCategories = [
  { name: 'Wedding Planner', vendorCount: 1, status: 'Active', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Venue', vendorCount: 1, status: 'Active', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Photographer', vendorCount: 1, status: 'Draft', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Decoration', vendorCount: 1, status: 'Active', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Catering', vendorCount: 1, status: 'Active', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Dress & Attire', vendorCount: 1, status: 'Draft', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Invitations', vendorCount: 1, status: 'Active', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
  { name: 'Gifts & Favors', vendorCount: 0, status: 'Draft', iconUrl: 'https://placehold.co/48x48.png', backgroundUrl: 'https://placehold.co/300x300.png' },
];

interface Category {
  name: string;
  vendorCount: number;
  status: string;
  iconUrl: string;
  backgroundUrl: string;
}

export default function VendorCategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleEditClick = (category: Category) => {
    setEditingCategory(category);
    setEditDialogOpen(true);
  };
  
  const handleSaveChanges = () => {
    if (editingCategory) {
      // Here you would typically call an API to save the changes.
      // For this mock, we'll just log it and update the local state.
      console.log('Saving changes for:', editingCategory);
       setCategories(prev => 
        prev.map(cat => (cat.name === editingCategory.name ? editingCategory : cat))
      );
      setEditDialogOpen(false);
      setEditingCategory(null);
    }
  };


  return (
    <>
      <div className="flex items-center">
         <h1 className="text-lg font-semibold md:text-2xl">Vendor Categories</h1>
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
            <CardTitle>Vendor Categories</CardTitle>
            <CardDescription>
              Manage the categories for your vendors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Vendor Count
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
                      {category.vendorCount}
                    </TableCell>
                    <TableCell>
                       <Button size="sm" variant="outline" onClick={() => handleEditClick(category)}>Edit</Button>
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
        
        <Dialog open={isEditDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogContent>
                 <DialogHeader>
                    <DialogTitle>Edit Category</DialogTitle>
                    <DialogDescription>
                      Update the details for the category.
                    </DialogDescription>
                  </DialogHeader>
                  {editingCategory && (
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="category-name">Category Name</Label>
                          <Input id="category-name" value={editingCategory.name} onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="status">Status</Label>
                          <Select
                            value={editingCategory.status}
                            onValueChange={(value) => setEditingCategory({...editingCategory, status: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Draft">Draft</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="icon-url">Icon URL</Label>
                          <Input id="icon-url" value={editingCategory.iconUrl} onChange={(e) => setEditingCategory({...editingCategory, iconUrl: e.target.value})} placeholder="https://example.com/icon.svg" />
                        </div>
                         <div className="space-y-2">
                          <Label htmlFor="background-url">Background Image URL</Label>
                          <Input id="background-url" value={editingCategory.backgroundUrl} onChange={(e) => setEditingCategory({...editingCategory, backgroundUrl: e.target.value})} placeholder="https://example.com/background.jpg" />
                        </div>
                    </div>
                  )}
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" onClick={handleSaveChanges}>Save Changes</Button>
                  </DialogFooter>
            </DialogContent>
        </Dialog>
    </>
  );
}
