'use client';

import { ProtectedLayout } from '@/components/ProtectedLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockBooks, mockStudents, mockStaff, mockIssuedBooks } from '@/data/mockData';
import { BarChart3, BookOpen, Users, BookMarked } from 'lucide-react';

function StatCard({ icon: Icon, title, value, description }: any) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const totalBooks = mockBooks.reduce((sum, book) => sum + book.quantity, 0);
  const availableBooks = mockBooks.reduce((sum, book) => sum + book.available, 0);
  const issuedBooksCount = mockIssuedBooks.filter((book) => !book.returnedDate).length;

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome to the Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={BookOpen}
            title="Total Books"
            value={totalBooks}
            description={`${availableBooks} available`}
          />
          <StatCard
            icon={Users}
            title="Total Students"
            value={mockStudents.length}
            description="Registered students"
          />
          <StatCard
            icon={Users}
            title="Total Staff"
            value={mockStaff.length}
            description="Library staff members"
          />
          <StatCard
            icon={BookMarked}
            title="Issued Books"
            value={issuedBooksCount}
            description="Currently issued"
          />
        </div>

        {/* Quick Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Issued Books</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockIssuedBooks.slice(0, 5).map((issue) => (
                  <div
                    key={issue.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-sm">{issue.studentName}</p>
                      <p className="text-xs text-muted-foreground">
                        Due: {new Date(issue.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                    {issue.fine > 0 && (
                      <div className="text-right">
                        <p className="font-bold text-red-600 dark:text-red-400">₹{issue.fine}</p>
                        <p className="text-xs text-muted-foreground">Fine</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Books by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from(new Set(mockBooks.map((b) => b.category))).map((category) => {
                  const count = mockBooks.filter((b) => b.category === category).length;
                  return (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{category}</span>
                      <span className="text-sm font-bold text-primary">{count}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  );
}
