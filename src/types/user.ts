export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  age: number;
  bloodType: string;
  weight: number;
  height: number;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
}
