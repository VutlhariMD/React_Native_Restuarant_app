import type { Request } from 'express';

//Our own type that has two possible roles. a user or an admin to assign different roles different permissions
export type UserRole = 'user' | 'admin';


//Information we would like to keep of the logged in user
export interface AuthPayload {
  id: number;
  email: string;
  name: string;
  role: string;
}
//This is the type of request that we want to send to the backend when a user makes a request.
//This  is simply the structure of the a request that contains the logged-in user's information
export type AuthedRequest = Request & {
  user?: AuthPayload;
};

export interface User {
  id: number;
  name: string;
  surname: string;
  email: string;
  password_hash: string;
  contact_number: string | null;
  address: string | null;
  card_last4: string | null;
  card_brand: string | null;
  role: string;
  created_at: Date;
}
