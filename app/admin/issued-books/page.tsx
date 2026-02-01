'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockIssuedBooks, mockBooks, IssuedBook } from '@/data/mockData';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function AdminIssuedBooksPage() {
  const [issuedBooks] = useState<IssuedBook[]>(mockIssuedBooks);

  const getBookTitle = (bookId: string) => {
    return mockBooks.find((b) => b.id === bookId)?.title || 'Unknown Book';
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Issued Books</h1>
          <p className="text-muted-foreground mt-2">View all issued books and their status</p>
        </div>

        {/* Issued Books Table */}
        <Card>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book Title</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Issued Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Fine</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {issuedBooks.map((issue) => (
                  <TableRow key={issue.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{getBookTitle(issue.bookId)}</TableCell>
                    <TableCell>{issue.studentName}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(issue.issuedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(issue.dueDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {issue.returnedDate ? (
                        <Badge variant="secondary">Returned</Badge>
                      ) : isOverdue(issue.dueDate) ? (
                        <Badge variant="destructive">Overdue</Badge>
                      ) : (
                        <Badge variant="default">Active</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-bold ${
                          issue.fine > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                        }`}
                      >
                        ₹{issue.fine}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </ProtectedLayout>
  );
}
