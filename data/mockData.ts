export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  quantity: number;
  available: number;
  description: string;
  coverUrl: string;
}

export interface IssuedBook {
  id: string;
  bookId: string;
  studentId: string;
  studentName: string;
  issuedDate: string;
  dueDate: string;
  returnedDate?: string;
  fine: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  course: string;
  joinDate: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  position: string;
  joinDate: string;
}

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    isbn: '978-0-7432-7356-5',
    quantity: 5,
    available: 3,
    description: 'A classic American novel set in the Jazz Age.',
    coverUrl: '/book-cover-1.jpg',
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Fiction',
    isbn: '978-0-06-112008-4',
    quantity: 4,
    available: 2,
    description: 'A gripping tale of racial injustice and childhood innocence.',
    coverUrl: '/book-cover-2.jpg',
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    category: 'Dystopian',
    isbn: '978-0-452-26423-9',
    quantity: 6,
    available: 4,
    description: 'A dystopian novel about totalitarianism and surveillance.',
    coverUrl: '/book-cover-3.jpg',
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Romance',
    isbn: '978-0-14-143951-8',
    quantity: 3,
    available: 1,
    description: 'A romantic novel of manners set in Regency England.',
    coverUrl: '/book-cover-4.jpg',
  },
  {
    id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    category: 'Fiction',
    isbn: '978-0-316-76948-0',
    quantity: 2,
    available: 2,
    description: 'The story of teenage rebellion and alienation.',
    coverUrl: '/book-cover-5.jpg',
  },
  {
    id: '6',
    title: 'Algorithms Unlocked',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    isbn: '978-0-262-52503-0',
    quantity: 7,
    available: 5,
    description: 'An introduction to algorithms for beginners.',
    coverUrl: '/book-cover-6.jpg',
  },
];

export const mockStudents: Student[] = [
  {
    id: 's1',
    name: 'Alice Johnson',
    email: 'alice@college.edu',
    rollNumber: 'CS001',
    course: 'Computer Science',
    joinDate: '2023-09-01',
  },
  {
    id: 's2',
    name: 'Bob Smith',
    email: 'bob@college.edu',
    rollNumber: 'CS002',
    course: 'Computer Science',
    joinDate: '2023-09-01',
  },
  {
    id: 's3',
    name: 'Carol White',
    email: 'carol@college.edu',
    rollNumber: 'EN001',
    course: 'English Literature',
    joinDate: '2023-09-01',
  },
];

export const mockStaff: Staff[] = [
  {
    id: 'st1',
    name: 'David Brown',
    email: 'david@college.edu',
    position: 'Librarian',
    joinDate: '2022-01-15',
  },
  {
    id: 'st2',
    name: 'Eva Martinez',
    email: 'eva@college.edu',
    position: 'Assistant Librarian',
    joinDate: '2023-03-20',
  },
];

export const mockIssuedBooks: IssuedBook[] = [
  {
    id: 'ib1',
    bookId: '1',
    studentId: 's1',
    studentName: 'Alice Johnson',
    issuedDate: '2024-01-15',
    dueDate: '2024-02-15',
    fine: 0,
  },
  {
    id: 'ib2',
    bookId: '3',
    studentId: 's2',
    studentName: 'Bob Smith',
    issuedDate: '2024-01-20',
    dueDate: '2024-02-20',
    fine: 50,
  },
];
