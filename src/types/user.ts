export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface UserCreateUpdateData {
  name?: string;
  username?: string;
  email?: string;
  address?: Partial<User['address']>;
  phone?: string;
  website?: string;
  company?: Partial<User['company']>;
}

export interface ProcessedUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  originalUser: User;
}

export interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
}

export interface UserFilters {
  firstName?: string;
  lastName?: string;
  email?: string;
  department?: string;
}

export interface SortConfig {
  key: 'firstName' | 'lastName' | 'email' | 'department';
  direction: 'asc' | 'desc';
}
