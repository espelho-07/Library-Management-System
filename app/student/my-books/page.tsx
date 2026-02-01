'use client';

import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockIssuedBooks, mockBooks } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Calendar, DollarSign } from 'lucide-react';

export default function StudentMyBooksPage() {
  const myIssuedBooks = mockIssuedBooks.filter((b) => !b.returnedDate);

  const overdueBooks = myIssuedBooks.filter((b) => new Date(b.dueDate) < new Date());
  const dueWithinThreeDays = myIssuedBooks.filter((b) => {
    const dueDate = new Date(b.dueDate);
    const today = new Date();
    const daysUntilDue = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilDue > 0 && daysUntilDue <= 3;
  });

  const totalFines = mockIssuedBooks.filter((b) => b.fine > 0).reduce((sum, b) => sum + b.fine, 0);

  return (
    <ProtectedLayout requiredRole="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Books</h1>
          <p className="text-muted-foreground mt-2">View your currently issued books</p>
        </div>

        {/* Alerts */}
        {overdueBooks.length > 0 && (
          <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-900 dark:text-red-100">You have overdue books!</p>
              <p className="text-sm text-red-800 dark:text-red-200 mt-1">
                {overdueBooks.length} book{overdueBooks.length > 1 ? 's' : ''} past due. Please return them immediately.
              </p>
            </div>
          </div>
        )}

        {dueWithinThreeDays.length > 0 && overdueBooks.length === 0 && (
          <div className="p-4 bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg flex gap-3">
            <Calendar className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-orange-900 dark:text-orange-100">Books due soon</p>
              <p className="text-sm text-orange-800 dark:text-orange-200 mt-1">
                {dueWithinThreeDays.length} book{dueWithinThreeDays.length > 1 ? 's' : ''} due within 3 days.
              </p>
            </div>
          </div>
        )}

        {totalFines > 0 && (
          <div className="p-4 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg flex gap-3">
            <DollarSign className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-900 dark:text-yellow-100">Outstanding fine</p>
              <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-1">
                You have a fine of ₹{totalFines} due. Pay to avoid penalties.
              </p>
            </div>
          </div>
        )}

        {/* Books List */}
        {myIssuedBooks.length > 0 ? (
          <div className="space-y-3">
            {myIssuedBooks.map((issue) => {
              const book = mockBooks.find((b) => b.id === issue.bookId);
              const isOverdue = new Date(issue.dueDate) < new Date();
              const daysUntilDue = Math.floor(
                (new Date(issue.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
              );

              return (
                <Card
                  key={issue.id}
                  className={`border-2 ${
                    isOverdue
                      ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950'
                      : daysUntilDue <= 3
                        ? 'border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950'
                        : 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950'
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{book?.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{book?.author}</p>
                      </div>
                      <Badge
                        variant={
                          isOverdue
                            ? 'destructive'
                            : daysUntilDue <= 3
                              ? 'secondary'
                              : 'default'
                        }
                      >
                        {isOverdue
                          ? '⚠ Overdue'
                          : daysUntilDue <= 3
                            ? '⏰ Due Soon'
                            : '✓ On Track'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Issued</p>
                        <p className="text-sm font-medium">
                          {new Date(issue.issuedDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Due Date</p>
                        <p
                          className={`text-sm font-bold ${
                            isOverdue ? 'text-red-600 dark:text-red-400' : ''
                          }`}
                        >
                          {new Date(issue.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          {isOverdue ? 'Days Overdue' : 'Days Left'}
                        </p>
                        <p
                          className={`text-sm font-bold ${
                            isOverdue
                              ? 'text-red-600 dark:text-red-400'
                              : daysUntilDue <= 3
                                ? 'text-orange-600 dark:text-orange-400'
                                : 'text-green-600 dark:text-green-400'
                          }`}
                        >
                          {Math.abs(daysUntilDue)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Fine</p>
                        <p
                          className={`text-sm font-bold ${
                            issue.fine > 0 ? 'text-red-600 dark:text-red-400' : ''
                          }`}
                        >
                          ₹{issue.fine}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">You have no books issued right now.</p>
              <p className="text-sm text-muted-foreground mt-2">Visit the Browse Books section to request books.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </ProtectedLayout>
  );
}
