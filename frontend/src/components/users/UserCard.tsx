/**
 * UserCard Component
 * 
 * Displays a user's information in a card format.
 * Used in the user list to show each user's summary.
 */

import { Link } from 'react-router-dom';
import { User } from '@/types/User';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Mail, ArrowRight } from 'lucide-react';

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  // Generate initials from first and last name
  const initials = `${user.firstname[0]}${user.lastname[0]}`.toUpperCase();
  
  // Generate a consistent color based on user id
  const avatarColors = [
    'bg-primary/10 text-primary',
    'bg-accent text-accent-foreground',
    'bg-secondary text-secondary-foreground',
  ];
  const colorClass = avatarColors[user.id % avatarColors.length];

  return (
    <Card className="group animate-fade-in card-hover">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          {/* User Info */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Avatar className={`h-10 w-10 sm:h-12 sm:w-12 shrink-0 ${colorClass}`}>
              <AvatarFallback className={colorClass}>
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-0.5 sm:space-y-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {user.firstname} {user.lastname}
              </h3>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground min-w-0">
                <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>
          </div>

          {/* View Details Button */}
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="self-end sm:self-auto sm:opacity-0 sm:group-hover:opacity-100 transition-smooth shrink-0"
          >
            <Link to={`/users/${user.id}`}>
              View
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserCard;
