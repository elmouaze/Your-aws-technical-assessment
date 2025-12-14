/**
 * CreateUserModal Component
 * 
 * Modal dialog for creating a new user.
 * Contains a form with validation for user details.
 */

import { useState } from 'react';
import { CreateUserPayload } from '@/types/User';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

interface CreateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (userData: CreateUserPayload) => Promise<void>;
}

const CreateUserModal = ({ isOpen, onClose, onSubmit }: CreateUserModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<CreateUserPayload>({
    firstname: '',
    lastname: '',
    email: '',
    phone_number: '',
    title: '',
    bio: '',
  });
  const [errors, setErrors] = useState<Partial<CreateUserPayload>>({});

  /**
   * Validates the form data
   * @returns boolean - True if form is valid
   */
  const validateForm = (): boolean => {
    const newErrors: Partial<CreateUserPayload> = {};

    if (!formData.firstname.trim()) {
      newErrors.firstname = 'First name is required';
    }
    if (!formData.lastname.trim()) {
      newErrors.lastname = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await onSubmit(formData);
      // Reset form on success
      setFormData({ firstname: '', lastname: '', email: '', phone_number: '', title: '', bio: '' });
      setErrors({});
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles input changes
   */
  const handleChange = (field: keyof CreateUserPayload, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  /**
   * Handles modal close
   */
  const handleClose = () => {
    if (!isLoading) {
      setFormData({ firstname: '', lastname: '', email: '', phone_number: '', title: '', bio: '' });
      setErrors({});
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle>Create New User</DialogTitle>
          <DialogDescription>
            Add a new user to the system. Fill in all the required fields.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {/* First Name */}
            <div className="space-y-2">
              <Label htmlFor="firstname">First Name</Label>
              <Input
                id="firstname"
                placeholder="Enter first name"
                value={formData.firstname}
                onChange={(e) => handleChange('firstname', e.target.value)}
                className={errors.firstname ? 'border-destructive' : ''}
                disabled={isLoading}
              />
              {errors.firstname && (
                <p className="text-sm text-destructive">{errors.firstname}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <Label htmlFor="lastname">Last Name</Label>
              <Input
                id="lastname"
                placeholder="Enter last name"
                value={formData.lastname}
                onChange={(e) => handleChange('lastname', e.target.value)}
                className={errors.lastname ? 'border-destructive' : ''}
                disabled={isLoading}
              />
              {errors.lastname && (
                <p className="text-sm text-destructive">{errors.lastname}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={errors.email ? 'border-destructive' : ''}
                disabled={isLoading}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                placeholder="+1 555-0100"
                value={formData.phone_number}
                onChange={(e) => handleChange('phone_number', e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Software Engineer"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Input
                id="bio"
                placeholder="Tell us about this user..."
                value={formData.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <DialogFooter className="pt-4 shrink-0 border-t mt-4">
            <Button type="button" variant="outline" onClick={handleClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create User
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserModal;
