
'use client';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Badge } from '@/components/ui/badge';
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
import { Button } from '@/components/ui/button';

interface Registration {
  id: string;
  businessName: string;
  category: string;
  email: string;
  phone: string;
  createdAt: Timestamp;
  status: 'pending' | 'approved' | 'rejected';
}

export default function RegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'vendor_registrations'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const registrationsData: Registration[] = [];
      querySnapshot.forEach((doc) => {
        registrationsData.push({ id: doc.id, ...doc.data() } as Registration);
      });
      setRegistrations(registrationsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const formatDate = (timestamp: Timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" => {
    switch (status) {
      case 'approved':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'rejected':
        return 'destructive';
      default:
        return 'secondary';
    }
  };


  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Vendor Registrations</h1>
      </div>
      <Card x-chunk="dashboard-06-chunk-0" className="mt-6">
        <CardHeader>
          <CardTitle>Vendor Registrations</CardTitle>
          <CardDescription>
            Review and manage new vendor applications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Loading registrations...</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Business Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="hidden md:table-cell">Contact</TableHead>
                  <TableHead className="hidden md:table-cell">Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.length > 0 ? (
                  registrations.map((reg) => (
                    <TableRow key={reg.id}>
                      <TableCell className="font-medium">{reg.businessName}</TableCell>
                      <TableCell>{reg.category}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div>{reg.email}</div>
                        <div>{reg.phone}</div>
                      </TableCell>
                       <TableCell className="hidden md:table-cell">
                        {formatDate(reg.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(reg.status)} className="capitalize">
                          {reg.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Button size="sm" variant="outline">View</Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">
                      No registrations found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{registrations.length}</strong> of <strong>{registrations.length}</strong> registrations
          </div>
        </CardFooter>
      </Card>
    </>
  );
}
