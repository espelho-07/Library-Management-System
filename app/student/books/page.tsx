'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockBooks, Book } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Search, BookOpen } from 'lucide-react';

export default function StudentBooksPage() {
  const [books] = useState<Book[]>(mockBooks);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>(books);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  const categories = Array.from(new Set(books.map((b) => b.category)));

  const handleSearch = (term: string, category: string, availability: string) => {
    setSearchTerm(term);
    let filtered = books;

    if (term) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(term.toLowerCase()) ||
          book.author.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (category !== 'all') {
      filtered = filtered.filter((book) => book.category === category);
    }

    if (availability === 'available') {
      filtered = filtered.filter((book) => book.available > 0);
    } else if (availability === 'unavailable') {
      filtered = filtered.filter((book) => book.available === 0);
    }

    setFilteredBooks(filtered);
  };

  return (
    <ProtectedLayout requiredRole="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Browse Books</h1>
          <p className="text-muted-foreground mt-2">Discover and search books in our library</p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value, categoryFilter, availabilityFilter)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={(value) => handleSearch(searchTerm, value, availabilityFilter)}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={availabilityFilter}
            onValueChange={(value) => handleSearch(searchTerm, categoryFilter, value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Books</SelectItem>
              <SelectItem value="available">Available Only</SelectItem>
              <SelectItem value="unavailable">Currently Unavailable</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader className="pb-3">
                  <div className="space-y-2">
                    <CardTitle className="line-clamp-2 text-base">{book.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 flex-1 flex flex-col">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Category</p>
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                      {book.category}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Total Copies</p>
                      <p className="text-lg font-bold">{book.quantity}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Available</p>
                      <p
                        className={`text-lg font-bold ${
                          book.available > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {book.available}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-2 mt-auto bg-transparent"
                    onClick={() => {
                      setSelectedBook(book);
                      setViewDialogOpen(true);
                    }}
                  >
                    <BookOpen className="w-4 h-4" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground">No books found matching your search.</p>
          </div>
        )}

        {/* Book Details Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{selectedBook?.title}</DialogTitle>
              <DialogDescription>{selectedBook?.author}</DialogDescription>
            </DialogHeader>

            {selectedBook && (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-1">Description</p>
                  <p className="text-sm text-muted-foreground">{selectedBook.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">ISBN</p>
                    <p className="text-sm font-medium">{selectedBook.isbn}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Category</p>
                    <p className="text-sm font-medium">{selectedBook.category}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 p-3 bg-muted rounded-lg">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-lg font-bold">{selectedBook.quantity}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Available</p>
                    <p
                      className={`text-lg font-bold ${
                        selectedBook.available > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {selectedBook.available}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Issued</p>
                    <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                      {selectedBook.quantity - selectedBook.available}
                    </p>
                  </div>
                </div>

                {selectedBook.available === 0 && (
                  <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded">
                    <p className="text-sm font-medium text-red-900 dark:text-red-100">Currently Unavailable</p>
                    <p className="text-xs text-red-800 dark:text-red-200 mt-1">
                      All copies are currently issued. Check back later.
                    </p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedLayout>
  );
}
