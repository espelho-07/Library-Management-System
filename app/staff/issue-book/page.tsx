'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockBooks, mockStudents, mockIssuedBooks, IssuedBook } from '@/data/mockData';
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

export default function IssueBookPage() {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedBook, setSelectedBook] = useState('');
  const [dueDays, setDueDays] = useState('14');
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>(mockIssuedBooks);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleIssueBook = () => {
    if (!selectedStudent || !selectedBook || !dueDays) {
      setError('Please fill in all fields');
      return;
    }

    const student = mockStudents.find((s) => s.id === selectedStudent);
    const book = mockBooks.find((b) => b.id === selectedBook);

    if (!student || !book) {
      setError('Invalid selection');
      return;
    }

    if (book.available <= 0) {
      setError('This book is not available');
      return;
    }

    const today = new Date();
    const dueDate = new Date(today);
    dueDate.setDate(dueDate.getDate() + Number(dueDays));

    const newIssue: IssuedBook = {
      id: Math.random().toString(36).substr(2, 9),
      bookId: book.id,
      studentId: student.id,
      studentName: student.name,
      issuedDate: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      fine: 0,
    };

    // Update book availability
    const updatedBooks = mockBooks.map((b) =>
      b.id === book.id ? { ...b, available: b.available - 1 } : b
    );
    Object.assign(mockBooks, updatedBooks);

    setIssuedBooks([...issuedBooks, newIssue]);
    setSuccess(`Book issued successfully to ${student.name}`);
    setSelectedStudent('');
    setSelectedBook('');
    setDueDays('14');

    setTimeout(() => setSuccess(''), 3000);
  };

  const selectedBookObj = mockBooks.find((b) => b.id === selectedBook);

  return (
    <ProtectedLayout requiredRole="staff">
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Issue Book</h1>
          <p className="text-muted-foreground mt-2">Issue books to students</p>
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
            <CardTitle>Issue Book Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Student Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Student *</label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a student" />
                </SelectTrigger>
                <SelectContent>
                  {mockStudents.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name} ({student.rollNumber})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Book Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Book *</label>
              <Select value={selectedBook} onValueChange={setSelectedBook}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a book" />
                </SelectTrigger>
                <SelectContent>
                  {mockBooks.filter((b) => b.available > 0).map((book) => (
                    <SelectItem key={book.id} value={book.id}>
                      {book.title} ({book.available} available)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Book Info */}
            {selectedBookObj && (
              <div className="p-4 bg-muted rounded-lg border border-border">
                <h4 className="font-medium mb-2">{selectedBookObj.title}</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Author</p>
                    <p className="font-medium">{selectedBookObj.author}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Available</p>
                    <p className="font-medium text-green-600 dark:text-green-400">
                      {selectedBookObj.available}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Category</p>
                    <p className="font-medium">{selectedBookObj.category}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Due Days Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Due Days *</label>
              <Select value={dueDays} onValueChange={setDueDays}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="14">14 days</SelectItem>
                  <SelectItem value="21">21 days</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Issue Button */}
            <Button onClick={handleIssueBook} size="lg" className="w-full">
              Issue Book
            </Button>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  );
}
