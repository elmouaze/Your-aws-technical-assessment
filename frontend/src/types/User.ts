/**
 * User Interface
 * Represents a user entity in the application
 */
export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string;
  title?: string;
  bio?: string;
  createdAt?: string;
}

/**
 * CreateUserPayload
 * Data required to create a new user
 */
export interface CreateUserPayload {
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string;
  title?: string;
  bio?: string;
}

/**
 * UpdateUserPayload
 * Data required to update an existing user
 */
export interface UpdateUserPayload {
  firstname?: string;
  lastname?: string;
  email?: string;
  phone_number?: string;
  title?: string;
  bio?: string;
}
