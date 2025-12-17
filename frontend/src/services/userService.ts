/**
 * User Service
 * 
 * Handles all user-related API operations with the backend.
 */

import { User, CreateUserPayload, UpdateUserPayload } from '@/types/User';

// Backend API URL - requires VITE_API_BASE_URL in production, falls back to relative in dev
const API_BASE_URL = (() => {
  const value = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

  // In production we require an explicit API URL to avoid misrouting calls
  if (import.meta.env.PROD && !value) {
    throw new Error('VITE_API_BASE_URL is required in production builds');
  }

  return value ?? '';
})();

/**
 * Fetches all users from the API
 * @returns Promise<User[]> - Array of all users
 */
export const getAllUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_BASE_URL}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};

/**
 * Fetches a single user by ID
 * @param id - The user's unique identifier
 * @returns Promise<User | null> - The user object or null if not found
 */
export const getUserById = async (id: number): Promise<User | null> => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  return response.json();
};

/**
 * Creates a new user
 * @param userData - The user data to create
 * @returns Promise<User> - The created user with assigned ID
 */
export const createUser = async (userData: CreateUserPayload): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to create user');
  }
  return response.json();
};

/**
 * Updates an existing user
 * @param id - The user's unique identifier
 * @param userData - The updated user data
 * @returns Promise<User | null> - The updated user or null if not found
 */
export const updateUser = async (id: number, userData: UpdateUserPayload): Promise<User | null> => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to update user');
  }
  return response.json();
};

/**
 * Deletes a user by ID
 * @param id - The user's unique identifier
 * @returns Promise<boolean> - True if deleted successfully
 */
export const deleteUser = async (id: number): Promise<boolean> => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE',
  });
  if (response.status === 404) {
    return false;
  }
  if (!response.ok) {
    throw new Error('Failed to delete user');
  }
  return true;
};
