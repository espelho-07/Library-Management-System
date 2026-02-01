'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockBooks, Book } from '@/data/mockData';
import { BookTable } from '@/components/BookTable';
import { BookDialog } from '@/components/BookDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BookPlus, Search } from 'lucide-react';

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>(books);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | undefined>();

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    const filtered = books.filter(
      (book) =>
        book.title.toLowerCase().includes(term.toLowerCase()) ||
        book.author.toLowerCase().includes(term.toLowerCase()) ||
        book.isbn.includes(term)
    );
    setFilteredBooks(filtered);
  };

  const handleAddBook = () => {
    setSelectedBook(undefined);
    setDialogOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setDialogOpen(true);
  };

  const handleDeleteBook = (bookId: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      const updated = books.filter((b) => b.id !== bookId);
      setBooks(updated);
      setFilteredBooks(updated.filter((b) =>
        b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.author.toLowerCase().includes(searchTerm.toLowerCase())
      ));
    }
  };

  const handleSaveBook = (bookData: Partial<Book>) => {
    if (selectedBook) {
      // Edit existing book
      const updated = books.map((b) => (b.id === selectedBook.id ? { ...b, ...bookData } : b));
      setBooks(updated);
      setFilteredBooks(updated);
    } else {
      // Add new book
      const newBook: Book = {
        ...(bookData as Book),
        id: Math.random().toString(36).substr(2, 9),
      };
      const updated = [...books, newBook];
      setBooks(updated);
      setFilteredBooks(updated);
    }
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Books</h1>
          <p className="text-muted-foreground mt-2">Add, edit, or remove books from the library</p>
        </div>

        {/* Search and Add Button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by title, author, or ISBN..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAddBook} className="gap-2">
            <BookPlus className="w-4 h-4" />
            Add Book
          </Button>
        </div>

        {/* Books Table */}
        {filteredBooks.length > 0 ? (
          <BookTable
            books={filteredBooks}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
            onView={() => {}}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found matching your search.</p>
          </div>
        )}

        {/* Book Dialog */}
        <BookDialog
          open={dialogOpen}
          book={selectedBook}
          onClose={() => {
            setDialogOpen(false);
            setSelectedBook(undefined);
          }}
          onSave={handleSaveBook}
        />
      </div>
    </ProtectedLayout>
  );
}
