'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockBooks, mockIssuedBooks, IssuedBook } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function ReturnBookPage() {
  const [selectedIssue, setSelectedIssue] = useState('');
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>(mockIssuedBooks);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const activeIssues = issuedBooks.filter((i) => !i.returnedDate);

  const handleReturnBook = () => {
    if (!selectedIssue) {
      setError('Please select a book to return');
      return;
    }

    const issue = issuedBooks.find((i) => i.id === selectedIssue);
    if (!issue) {
      setError('Issue not found');
      return;
    }

    // Calculate fine if overdue
    const dueDate = new Date(issue.dueDate);
    const returnDate = new Date();
    let fine = issue.fine;

    if (returnDate > dueDate) {
      const daysOverdue = Math.floor((returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
      fine = daysOverdue * 10; // 10 rupees per day
    }

    // Update issue
    const updated = issuedBooks.map((i) =>
      i.id === selectedIssue
        ? {
            ...i,
            returnedDate: returnDate.toISOString().split('T')[0],
            fine,
          }
        : i
    );
    setIssuedBooks(updated);

    // Update book availability
    const book = mockBooks.find((b) => b.id === issue.bookId);
    if (book) {
      book.available += 1;
    }

    const message =
      fine > 0
        ? `Book returned successfully. Fine: ₹${fine}`
        : 'Book returned successfully. No fine.';

    setSuccess(message);
    setSelectedIssue('');

    setTimeout(() => setSuccess(''), 3000);
  };

  const selectedIssueObj = issuedBooks.find((i) => i.id === selectedIssue);

  return (
    <ProtectedLayout requiredRole="staff">
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Return Book</h1>
          <p className="text-muted-foreground mt-2">Process book returns from students</p>
        </div>

        {success && (
          <Alert className="border-green-600 bg-green-50 dark:bg-green-950">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-900 dark:text-green-100">Success</AlertTitle>
            <AlertDescription className="text-green-800 dark:text-green-200">{success}</AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Return Book Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Book Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Book to Return *</label>
              <Select value={selectedIssue} onValueChange={setSelectedIssue}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a book" />
                </SelectTrigger>
                <SelectContent>
                  {activeIssues.map((issue) => {
                    const book = mockBooks.find((b) => b.id === issue.bookId);
                    return (
                      <SelectItem key={issue.id} value={issue.id}>
                        {book?.title} - {issue.studentName}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Issue Details */}
            {selectedIssueObj && (
              <div className="p-4 bg-muted rounded-lg border border-border space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Student</p>
                  <p className="font-medium">{selectedIssueObj.studentName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Issued Date</p>
                    <p className="font-medium">{new Date(selectedIssueObj.issuedDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p
                      className={`font-medium ${
                        new Date(selectedIssueObj.dueDate) < new Date()
                          ? 'text-red-600 dark:text-red-400'
                          : ''
                      }`}
                    >
                      {new Date(selectedIssueObj.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {new Date(selectedIssueObj.dueDate) < new Date() && (
                  <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded">
                    <p className="text-xs font-medium text-red-900 dark:text-red-100 mb-1">
                      Overdue by {Math.floor((new Date().getTime() - new Date(selectedIssueObj.dueDate).getTime()) / (1000 * 60 * 60 * 24))} days
                    </p>
                    <p className="text-sm font-bold text-red-600 dark:text-red-400">
                      Fine: ₹
                      {Math.floor((new Date().getTime() - new Date(selectedIssueObj.dueDate).getTime()) / (1000 * 60 * 60 * 24)) *
                        10}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Return Button */}
            <Button onClick={handleReturnBook} size="lg" className="w-full">
              Confirm Return
            </Button>
          </CardContent>
        </Card>

        {/* Active Issues Info */}
        <Card>
          <CardHeader>
            <CardTitle>Active Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{activeIssues.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Books currently issued to students</p>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  );
}
