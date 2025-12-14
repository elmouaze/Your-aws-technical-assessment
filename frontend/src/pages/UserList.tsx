/**
 * UserList Page
 * 
 * Displays a list of all users with the ability to:
 * - View all users in the system
 * - Search/filter users
 * - Create a new user via modal
 * - Navigate to individual user details
 */

import { useState, useEffect, useMemo } from 'react';
import { User, CreateUserPayload } from '@/types/User';
import { getAllUsers, createUser } from '@/services/userService';
import Layout from '@/components/layout/Layout';
import UserCard from '@/components/users/UserCard';
import CreateUserModal from '@/components/users/CreateUserModal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import EmptyState from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { Plus, Search, Users } from 'lucide-react';

const UserList = () => {
  // State management
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Fetches all users on component mount
   */
  useEffect(() => {
    fetchUsers();
  }, []);

  /**
   * Fetches users from the API
   */
  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch users. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles creating a new user
   */
  const handleCreateUser = async (userData: CreateUserPayload) => {
    try {
      const newUser = await createUser(userData);
      setUsers(prev => [...prev, newUser]);
      toast({
        title: 'Success',
        description: `User ${newUser.firstname} ${newUser.lastname} created successfully.`,
        variant: 'success',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create user. Please try again.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  /**
   * Filters users based on search query
   */
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    
    const query = searchQuery.toLowerCase();
    return users.filter(
      user =>
        user.firstname.toLowerCase().includes(query) ||
        user.lastname.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  return (
    <Layout>
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Users</h1>
          <p className="mt-1 text-muted-foreground">
            Manage and view all users in the system
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSpinner text="Loading users..." />
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          icon={<Users className="h-8 w-8 text-muted-foreground" />}
          title={searchQuery ? 'No users found' : 'No users yet'}
          description={
            searchQuery
              ? 'Try adjusting your search query'
              : 'Get started by creating your first user'
          }
          action={
            !searchQuery && (
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First User
              </Button>
            )
          }
        />
      ) : (
        <>
          {/* User Count */}
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {filteredUsers.length} of {users.length} users
          </p>
          
          {/* User Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </>
      )}

      {/* Create User Modal */}
      <CreateUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateUser}
      />
    </Layout>
  );
};

export default UserList;
