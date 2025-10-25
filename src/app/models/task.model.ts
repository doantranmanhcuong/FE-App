export interface Task {
  _id?: string;
  title: string;
  description?: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  userId?: string;
}

export interface User {
  _id?: string;
  email: string;
  password: string;
  name?: string;
}