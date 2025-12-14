/**
 * UserDetails Page
 * 
 * Displays detailed information for a single user.
 * Provides functionality to:
 * - View user details
 * - Edit user information
 * - Delete the user
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { User, UpdateUserPayload } from '@/types/User';
import { getUserById, updateUser, deleteUser } from '@/services/userService';
import Layout from '@/components/layout/Layout';
import DeleteUserDialog from '@/components/users/DeleteUserDialog';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { toast } from '@/hooks/use-toast';
import { ArrowLeft, Edit, Trash2, Save, X, Mail, Calendar, Loader2, Phone, Briefcase, FileText } from 'lucide-react';
const UserDetails = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();

  // State management
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [formData, setFormData] = useState<UpdateUserPayload>({});
  const [errors, setErrors] = useState<Partial<UpdateUserPayload>>({});

  /**
   * Fetches user data on component mount
   */
  useEffect(() => {
    if (id) {
      fetchUser(parseInt(id));
    }
  }, [id]);

  /**
   * Fetches a single user by ID
   */
  const fetchUser = async (userId: number) => {
    setIsLoading(true);
    try {
      const data = await getUserById(userId);
      if (data) {
        setUser(data);
        setFormData({
          firstname: data.firstname,
          lastname: data.lastname,
          email: data.email,
          phone_number: data.phone_number || '',
          title: data.title || '',
          bio: data.bio || ''
        });
      } else {
        toast({
          title: 'Error',
          description: 'User not found.',
          variant: 'destructive'
        });
        navigate('/');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch user details.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Validates the form data
   */
  const validateForm = (): boolean => {
    const newErrors: Partial<UpdateUserPayload> = {};
    if (!formData.firstname?.trim()) {
      newErrors.firstname = 'First name is required';
    }
    if (!formData.lastname?.trim()) {
      newErrors.lastname = 'Last name is required';
    }
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles saving user updates
   */
  const handleSave = async () => {
    if (!validateForm() || !user) return;
    setIsSaving(true);
    try {
      const updatedUser = await updateUser(user.id, formData);
      if (updatedUser) {
        setUser(updatedUser);
        setIsEditing(false);
        toast({
          title: 'Success',
          description: 'User updated successfully.',
          variant: 'success'
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update user.',
        variant: 'destructive'
      });
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Handles deleting the user
   */
  const handleDelete = async (userId: number) => {
    try {
      await deleteUser(userId);
      toast({
        title: 'Success',
        description: 'User deleted successfully.',
        variant: 'success'
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete user.',
        variant: 'destructive'
      });
    }
  };

  /**
   * Cancels editing mode
   */
  const handleCancel = () => {
    if (user) {
      setFormData({
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        phone_number: user.phone_number || '',
        title: user.title || '',
        bio: user.bio || ''
      });
    }
    setErrors({});
    setIsEditing(false);
  };

  /**
   * Handles input changes
   */
  const handleChange = (field: keyof UpdateUserPayload, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };
  if (isLoading) {
    return <Layout>
        <LoadingSpinner text="Loading user details..." />
      </Layout>;
  }
  if (!user) {
    return <Layout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">User not found</p>
          <Button asChild className="mt-4">
            <Link to="/">Back to Users</Link>
          </Button>
        </div>
      </Layout>;
  }
  const initials = `${user.firstname[0]}${user.lastname[0]}`.toUpperCase();
  return <Layout>
      {/* Back Button */}
      <Button variant="ghost" asChild className="mb-6">
        <Link to="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Users
        </Link>
      </Button>

      <div className="animate-fade-in">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="pb-4">
            <div className="gap-4 flex flex-col">
              {/* User Avatar and Info */}
              <div className="flex items-center gap-3 sm:gap-4">
                <Avatar className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 bg-primary/10 text-primary">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg sm:text-xl">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <CardTitle className="text-xl sm:text-2xl truncate">
                    {user.firstname} {user.lastname}
                  </CardTitle>
                  <p className="mt-1 flex items-center gap-1.5 text-sm sm:text-base text-muted-foreground min-w-0">
                    <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </p>
                </div>
              </div>
              
              {/* Action Buttons */}
              {!isEditing && <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="flex-1 sm:flex-none">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setIsDeleteDialogOpen(true)} className="flex-1 sm:flex-none text-destructive hover:bg-destructive hover:text-destructive-foreground">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>}
            </div>
          </CardHeader>

          <CardContent>
            {/* User Information Display/Edit */}
            {isEditing ? <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstname">First Name</Label>
                    <Input id="firstname" value={formData.firstname || ''} onChange={e => handleChange('firstname', e.target.value)} className={errors.firstname ? 'border-destructive' : ''} />
                    {errors.firstname && <p className="text-sm text-destructive">{errors.firstname}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastname">Last Name</Label>
                    <Input id="lastname" value={formData.lastname || ''} onChange={e => handleChange('lastname', e.target.value)} className={errors.lastname ? 'border-destructive' : ''} />
                    {errors.lastname && <p className="text-sm text-destructive">{errors.lastname}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={formData.email || ''} onChange={e => handleChange('email', e.target.value)} className={errors.email ? 'border-destructive' : ''} />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone_number">Phone Number</Label>
                    <Input id="phone_number" value={formData.phone_number || ''} onChange={e => handleChange('phone_number', e.target.value)} placeholder="+1 555-0100" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={formData.title || ''} onChange={e => handleChange('title', e.target.value)} placeholder="e.g. Software Engineer" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" value={formData.bio || ''} onChange={e => handleChange('bio', e.target.value)} placeholder="Tell us about this user..." />
                </div>

                {/* Save/Cancel Buttons */}
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={handleCancel} disabled={isSaving}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </div> : <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">First Name</p>
                    <p className="mt-1 text-foreground">{user.firstname}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Last Name</p>
                    <p className="mt-1 text-foreground">{user.lastname}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="mt-1 text-foreground">{user.email}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" /> Phone Number
                    </p>
                    <p className="mt-1 text-foreground">{user.phone_number || '—'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" /> Title
                    </p>
                    <p className="mt-1 text-foreground">{user.title || '—'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> Bio
                  </p>
                  <p className="mt-1 text-foreground">{user.bio || '—'}</p>
                </div>
                {user.createdAt && <div className="flex items-center gap-2 pt-4 border-t">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Created on {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>}
              </div>}
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Dialog */}
      <DeleteUserDialog user={user} isOpen={isDeleteDialogOpen} onClose={() => setIsDeleteDialogOpen(false)} onConfirm={handleDelete} />
    </Layout>;
};
export default UserDetails;