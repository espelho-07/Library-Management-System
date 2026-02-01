'use client';

import { ProtectedLayout } from '@/components/ProtectedLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockBooks, mockIssuedBooks } from '@/data/mockData';
import { BookMarked, Calendar, AlertCircle, Zap } from 'lucide-react';

function StatCard({ icon: Icon, title, value, description, color }: any) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function StudentDashboard() {
  const myIssuedBooks = mockIssuedBooks.filter((b) => !b.returnedDate);
  const myFines = mockIssuedBooks.filter((b) => b.fine > 0).reduce((sum, b) => sum + b.fine, 0);
  const overdueBooks = myIssuedBooks.filter((b) => new Date(b.dueDate) < new Date());

  return (
    <ProtectedLayout requiredRole="student">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
          <p className="text-muted-foreground mt-2">View your issued books and account status</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={BookMarked}
            title="My Books"
            value={myIssuedBooks.length}
            description="Currently issued"
            color="bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400"
          />
          <StatCard
            icon={Calendar}
            title="Due Soon"
            value={myIssuedBooks.filter((b) => {
              const dueDate = new Date(b.dueDate);
              const today = new Date();
              const daysUntilDue = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              return daysUntilDue > 0 && daysUntilDue <= 3;
            }).length}
            description="Return within 3 days"
            color="bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400"
          />
          <StatCard
            icon={AlertCircle}
            title="Overdue"
            value={overdueBooks.length}
            description={overdueBooks.length > 0 ? 'Take action now' : 'None'}
            color="bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400"
          />
          <StatCard
            icon={Zap}
            title="Outstanding Fine"
            value={`₹${myFines}`}
            description={myFines > 0 ? 'Payment pending' : 'No fines'}
            color="bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400"
          />
        </div>

        {/* My Books Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>My Issued Books</CardTitle>
            </CardHeader>
            <CardContent>
              {myIssuedBooks.length > 0 ? (
                <div className="space-y-3">
                  {myIssuedBooks.map((issue) => {
                    const book = mockBooks.find((b) => b.id === issue.bookId);
                    const isOverdue = new Date(issue.dueDate) < new Date();
                    return (
                      <div
                        key={issue.id}
                        className={`p-3 border rounded-lg ${
                          isOverdue
                            ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950'
                            : 'border-border hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-sm">{book?.title}</p>
                            <p className="text-xs text-muted-foreground">{book?.author}</p>
                          </div>
                          {isOverdue && <span className="text-xs font-bold text-red-600 dark:text-red-400">OVERDUE</span>}
                        </div>
                        <div className="mt-2 flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            Due: {new Date(issue.dueDate).toLocaleDateString()}
                          </span>
                          {issue.fine > 0 && (
                            <span className="font-bold text-red-600 dark:text-red-400">Fine: ₹{issue.fine}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">You haven't issued any books yet.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">Current Status</p>
                <p className="text-lg font-bold">
                  {overdueBooks.length === 0 && myFines === 0 ? '✓ Good Standing' : '⚠ Attention Required'}
                </p>
              </div>

              {overdueBooks.length > 0 && (
                <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-xs font-medium text-red-900 dark:text-red-100">Overdue Books</p>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400 mt-1">{overdueBooks.length}</p>
                  <p className="text-xs text-red-800 dark:text-red-200 mt-2">Please return these books at the earliest.</p>
                </div>
              )}

              {myFines > 0 && (
                <div className="p-4 bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg">
                  <p className="text-xs font-medium text-orange-900 dark:text-orange-100">Outstanding Fine</p>
                  <p className="text-lg font-bold text-orange-600 dark:text-orange-400 mt-1">₹{myFines}</p>
                  <p className="text-xs text-orange-800 dark:text-orange-200 mt-2">Fine must be paid to issue new books.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  );
}
