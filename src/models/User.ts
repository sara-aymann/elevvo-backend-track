import bcrypt from 'bcrypt';

export interface User {
  id: number;
  username: string;
  passwordHash: string;
  role: 'USER' | 'ADMIN';
}

// Simulated database — normally this would be a real DB table
export const users: User[] = [];

// Helper to "register" a user with a securely hashed password
export async function createUser(username: string, plainPassword: string, role: 'USER' | 'ADMIN'): Promise<User> {
  const passwordHash = await bcrypt.hash(plainPassword, 10);
  const newUser: User = {
    id: users.length + 1,
    username,
    passwordHash,
    role,
  };
  users.push(newUser);
  return newUser;
}