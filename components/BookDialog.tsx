'use client';

import { useState } from 'react';
import { Book } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface BookDialogProps {
  open: boolean;
  book?: Book;
  onClose: () => void;
  onSave: (book: Partial<Book>) => void;
}

const categories = [
  'Fiction',
  'Non-Fiction',
  'Science',
  'History',
  'Biography',
  'Romance',
  'Dystopian',
  'Computer Science',
  'Mathematics',
  'Arts',
];

export function BookDialog({ open, book, onClose, onSave }: BookDialogProps) {
  const [formData, setFormData] = useState(
    book || {
      id: '',
      title: '',
      author: '',
      category: 'Fiction',
      isbn: '',
      quantity: 1,
      available: 1,
      description: '',
      coverUrl: '',
    }
  );

  const handleSave = () => {
    if (!formData.title || !formData.author || !formData.isbn) {
      alert('Please fill in all required fields');
      return;
    }
    onSave(formData);
    onClose();
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{book ? 'Edit Book' : 'Add New Book'}</DialogTitle>
          <DialogDescription>
            {book ? 'Update the book details' : 'Add a new book to the library'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Title *</label>
            <Input
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Book title"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Author *</label>
            <Input
              value={formData.author}
              onChange={(e) => handleChange('author', e.target.value)}
              placeholder="Author name"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">ISBN *</label>
            <Input
              value={formData.isbn}
              onChange={(e) => handleChange('isbn', e.target.value)}
              placeholder="ISBN number"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Total Quantity</label>
              <Input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => handleChange('quantity', Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Available</label>
              <Input
                type="number"
                min="0"
                value={formData.available}
                onChange={(e) => handleChange('available', Number(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Book description"
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              rows={3}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Book</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
