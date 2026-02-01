'use client';

import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockIssuedBooks } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminFinesPage() {
  const fineRecords = mockIssuedBooks.filter((issue) => issue.fine > 0);
  const totalFines = fineRecords.reduce((sum, issue) => sum + issue.fine, 0);

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fine Reports</h1>
          <p className="text-muted-foreground mt-2">View outstanding fines and payments</p>
        </div>

        {/* Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Outstanding Fines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">₹{totalFines}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Students with Fines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{fineRecords.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Fines Table */}
        <Card>
          <CardHeader>
            <CardTitle>Fine Details</CardTitle>
          </CardHeader>
          <CardContent>
            {fineRecords.length > 0 ? (
              <div className="space-y-3">
                {fineRecords.map((record, index) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{record.studentName}</p>
                      <p className="text-sm text-muted-foreground">
                        Due Date: {new Date(record.dueDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Days Overdue:{' '}
                        {Math.floor(
                          (new Date().getTime() - new Date(record.dueDate).getTime()) /
                            (1000 * 60 * 60 * 24)
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">₹{record.fine}</p>
                      <Badge variant="destructive" className="mt-2">
                        Pending
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No outstanding fines at the moment.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  );
}
