'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockBooks, mockIssuedBooks } from '@/data/mockData';
import { BookMarked, TrendingUp, Clock, AlertCircle } from 'lucide-react';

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

export default function StaffDashboard() {
  const currentlyIssued = mockIssuedBooks.filter((b) => !b.returnedDate).length;
  const overdueBooks = mockIssuedBooks.filter((b) => !b.returnedDate && new Date(b.dueDate) < new Date()).length;
  const totalFines = mockIssuedBooks.reduce((sum, b) => sum + b.fine, 0);

  return (
    <ProtectedLayout requiredRole="staff">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage book issuance and returns</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={BookMarked}
            title="Books Issued"
            value={currentlyIssued}
            description="Currently issued"
          />
          <StatCard
            icon={Clock}
            title="Due Soon"
            value={mockIssuedBooks.filter((b) => {
              const dueDate = new Date(b.dueDate);
              const today = new Date();
              const daysUntilDue = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              return daysUntilDue > 0 && daysUntilDue <= 3 && !b.returnedDate;
            }).length}
            description="Within 3 days"
          />
          <StatCard
            icon={AlertCircle}
            title="Overdue Books"
            value={overdueBooks}
            description="Require action"
          />
          <StatCard
            icon={TrendingUp}
            title="Outstanding Fines"
            value={`₹${totalFines}`}
            description="Total fines due"
          />
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Issuances</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockIssuedBooks.slice(0, 5).map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3 border border-border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm">{issue.studentName}</p>
                        <p className="text-xs text-muted-foreground">
                          Issued: {new Date(issue.issuedDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium">Due</p>
                        <p className="text-sm font-bold">
                          {new Date(issue.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Books</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockBooks.filter((b) => b.available > 0).slice(0, 6).map((book) => (
                  <div key={book.id} className="flex justify-between items-center p-2 hover:bg-muted rounded">
                    <div>
                      <p className="text-sm font-medium line-clamp-1">{book.title}</p>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                    </div>
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      {book.available}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  );
}
