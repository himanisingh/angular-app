export interface User {
    id: number;
    name: string;
    profession: string;
    accomplishment: string;
    imageId: string;
}

export interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  [key: string]: any; // optional for extra props
}