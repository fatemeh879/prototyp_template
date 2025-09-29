/**
 * Centralized user mapping utility
 * This ensures consistent user ID to name mapping across the entire application
 */

export interface User {
  userId: string;
  name: string;
}

export const USERS: User[] = [
  { userId: 'USER-001', name: 'Anna Andersson' },
  { userId: 'USER-002', name: 'Johan Petersson' },
  { userId: 'USER-003', name: 'Maria Johansson' },
  { userId: 'USER-004', name: 'Lars Larsson' },
  { userId: 'USER-005', name: 'Sara Nilsson' },
  { userId: 'USER-006', name: 'Erik Eriksson' },
];

/**
 * Get user name by user ID
 */
export const getUserName = (userId: string): string => {
  const user = USERS.find(u => u.userId === userId);
  return user?.name || 'Unknown User';
};

/**
 * Get user by user ID
 */
export const getUser = (userId: string): User | null => {
  return USERS.find(u => u.userId === userId) || null;
};

/**
 * Get all users for dropdown/select options
 */
export const getUserOptions = () => {
  return USERS.map(user => ({
    value: user.userId,
    label: user.name,
  }));
};
