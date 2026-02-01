# LibraryHub - Smart Library Management System

A modern, role-based library management system built with Next.js, TypeScript, and Tailwind CSS. This frontend application provides a complete interface for managing books, students, staff, and book issuance/returns.

## Features

### Admin Portal
- **Dashboard**: Overview of total books, students, staff, and issued books
- **Book Management**: Add, edit, delete, and view books with categories
- **Student Management**: CRUD operations for student records
- **Staff Management**: Manage library staff members
- **Issued Books Tracking**: View all issued books with status
- **Fine Reports**: Monitor outstanding fines and payments

### Staff Portal
- **Dashboard**: Quick overview of issued books and statistics
- **Browse Books**: Search and filter available books
- **Issue Books**: Issue books to students with configurable due dates
- **Return Books**: Process book returns and calculate fines
- **Issued Books List**: Track all issued books and their status

### Student Portal
- **Dashboard**: Personal book statistics and account status
- **Browse Books**: Search books with category and availability filters
- **My Books**: View currently issued books with due dates and fine status

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **State Management**: React Context API
- **Data**: Mock JSON data (no backend)

## Project Structure

```
/app
  /login           - Authentication page
  /admin           - Admin dashboard and management pages
  /staff           - Staff portal and operations
  /student         - Student dashboard and book browsing
  layout.tsx       - Root layout with AuthProvider
  page.tsx         - Home page redirect

/components
  Sidebar.tsx      - Navigation sidebar with mobile drawer
  Navbar.tsx       - Top navigation bar with theme toggle
  ProtectedLayout.tsx - Route protection wrapper
  BookTable.tsx    - Reusable book table component
  BookDialog.tsx   - Add/edit book dialog

/context
  AuthContext.tsx  - Authentication context and hooks

/data
  mockData.ts      - Mock database with books, students, staff, issued books

/lib
  utils.ts         - Utility functions
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. **Clone and install dependencies**:
```bash
npm install
# or
yarn install
```

2. **Run the development server**:
```bash
npm run dev
# or
yarn dev
```

3. **Open your browser**:
Navigate to `http://localhost:3000`

## Demo Credentials

### Admin Account
- Email: `admin@library.com`
- Password: `password123`
- Role: Admin

### Staff Account
- Email: `staff@library.com`
- Password: `password123`
- Role: Staff

### Student Account
- Email: `student@library.com`
- Password: `password123`
- Role: Student

## Key Features Explained

### Role-Based Access Control
The system uses React Context API to manage authentication and role-based routing. Users are redirected to their respective dashboards based on their role.

### Mock Data System
All data is stored in mock JSON format within the application. The CRUD operations modify the state without persisting to a database.

### Fine Calculation
Fines are automatically calculated based on:
- Due date of the book
- Return date
- ₹10 per day for overdue books

### Search & Filtering
- **Books**: Search by title, author, ISBN, and filter by category
- **Students/Staff**: Search by name, email, and other fields
- **Availability**: Filter books by availability status

### Responsive Design
- Mobile-first design approach
- Sidebar converts to drawer on mobile
- All components are fully responsive

## Features for Future Backend Integration

The codebase is structured to easily integrate with a real backend:

1. **API Routes**: Create route handlers in `/app/api` for CRUD operations
2. **Database Queries**: Replace mock data with actual API calls
3. **Authentication**: Implement JWT-based authentication
4. **Form Submission**: Update form handlers to call real endpoints
5. **Real-time Updates**: Add websockets for live notifications

## Customization

### Color Theme
Edit the design tokens in `/app/globals.css` to customize the color scheme:
```css
:root {
  --primary: oklch(...);
  --secondary: oklch(...);
  /* ... other colors ... */
}
```

### UI Components
shadcn/ui components can be found in `/components/ui/`. Modify them to match your design requirements.

### Mock Data
Update `/data/mockData.ts` to add or modify sample books, students, and staff members.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Server-side rendering where applicable
- Efficient component re-rendering with Context API
- Optimized bundle size with Tailwind CSS purging
- Skeleton loaders for better UX

## Accessibility

- WCAG 2.1 Level AA compliant
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create a GitHub issue or contact the development team.

---

**Built with ❤️ using v0 by Vercel**
