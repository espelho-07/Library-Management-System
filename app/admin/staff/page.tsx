'use client';

import { useState } from 'react';
import { ProtectedLayout } from '@/components/ProtectedLayout';
import { mockStaff, Staff } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { UserPlus, Edit2, Trash2, Search } from 'lucide-react';

export default function AdminStaffPage() {
  const [staffMembers, setStaffMembers] = useState<Staff[]>(mockStaff);
  const [filteredStaff, setFilteredStaff] = useState<Staff[]>(staffMembers);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | undefined>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
  });

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    const filtered = staffMembers.filter(
      (staff) =>
        staff.name.toLowerCase().includes(term.toLowerCase()) ||
        staff.email.toLowerCase().includes(term.toLowerCase()) ||
        staff.position.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredStaff(filtered);
  };

  const handleAddStaff = () => {
    setSelectedStaff(undefined);
    setFormData({ name: '', email: '', position: '' });
    setDialogOpen(true);
  };

  const handleEditStaff = (staff: Staff) => {
    setSelectedStaff(staff);
    setFormData({
      name: staff.name,
      email: staff.email,
      position: staff.position,
    });
    setDialogOpen(true);
  };

  const handleDeleteStaff = (staffId: string) => {
    if (confirm('Are you sure you want to delete this staff member?')) {
      const updated = staffMembers.filter((s) => s.id !== staffId);
      setStaffMembers(updated);
      setFilteredStaff(updated);
    }
  };

  const handleSaveStaff = () => {
    if (!formData.name || !formData.email || !formData.position) {
      alert('Please fill in all fields');
      return;
    }

    if (selectedStaff) {
      const updated = staffMembers.map((s) =>
        s.id === selectedStaff.id ? { ...s, ...formData } : s
      );
      setStaffMembers(updated);
      setFilteredStaff(updated);
    } else {
      const newStaff: Staff = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        joinDate: new Date().toISOString().split('T')[0],
      };
      const updated = [...staffMembers, newStaff];
      setStaffMembers(updated);
      setFilteredStaff(updated);
    }

    setDialogOpen(false);
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Staff</h1>
          <p className="text-muted-foreground mt-2">Add, edit, or remove staff members</p>
        </div>

        {/* Search and Add Button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or position..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAddStaff} className="gap-2">
            <UserPlus className="w-4 h-4" />
            Add Staff
          </Button>
        </div>

        {/* Staff Table */}
        <Card>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.map((staff) => (
                  <TableRow key={staff.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{staff.name}</TableCell>
                    <TableCell>{staff.email}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                        {staff.position}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(staff.joinDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditStaff(staff)}
                          className="h-8 w-8"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteStaff(staff.id)}
                          className="h-8 w-8 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Add/Edit Staff Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{selectedStaff ? 'Edit Staff Member' : 'Add New Staff Member'}</DialogTitle>
              <DialogDescription>
                {selectedStaff ? 'Update staff details' : 'Add a new staff member to the system'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Staff name"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email address"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Position *</label>
                <Input
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  placeholder="Job position"
                />
              </div>

              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveStaff}>Save Staff</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedLayout>
  );
}
