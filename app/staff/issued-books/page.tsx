'use client';

import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockIssuedBooks, mockBooks } from '@/data/mockData';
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

export default function StaffIssuedBooksPage() {
  const getBookTitle = (bookId: string) => {
    return mockBooks.find((b) => b.id === bookId)?.title || 'Unknown Book';
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const activeIssues = mockIssuedBooks.filter((issue) => !issue.returnedDate);

  return (
    <ProtectedLayout requiredRole="staff">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Issued Books</h1>
          <p className="text-muted-foreground mt-2">Track all issued books and their status</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Active Issues</p>
            <p className="text-3xl font-bold mt-2">{activeIssues.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Overdue</p>
            <p className="text-3xl font-bold mt-2 text-red-600 dark:text-red-400">
              {activeIssues.filter((i) => isOverdue(i.dueDate)).length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Total Outstanding Fine</p>
            <p className="text-3xl font-bold mt-2 text-orange-600 dark:text-orange-400">
              ₹{mockIssuedBooks.reduce((sum, i) => sum + i.fine, 0)}
            </p>
          </Card>
        </div>

        {/* Issued Books Table */}
        <Card>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book Title</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Issued Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Fine</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockIssuedBooks.map((issue) => (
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
