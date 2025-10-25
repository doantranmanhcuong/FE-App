import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Task } from '../../models/task';
import { CalendarEvent } from 'angular-calendar';

export const colors = {
  low: { primary: '#d4edda', secondary: '#155724' },
  medium: { primary: '#fff3cd', secondary: '#856404' },
  high: { primary: '#f8d7da', secondary: '#721c24' }
};

@Injectable({ providedIn: 'root' })
export class TaskService {
  private mockTasks: Task[] = [
    { _id: '1', title: 'Học Angular', dueDate: new Date(2025, 9, 26), priority: 'high', completed: false },
    { _id: '2', title: 'Demo Prototype', dueDate: new Date(2025, 9, 25), priority: 'medium', completed: true },
    { _id: '3', title: 'Ăn tối', dueDate: new Date(2025, 9, 27), priority: 'low', completed: false }
  ];

  constructor() {}  // Fix: Bỏ HttpClient

  getTasks(): Observable<Task[]> {
    return of(this.mockTasks).pipe(delay(500));
  }

  createTask(task: Omit<Task, '_id'>): Observable<Task> {
    const newTask: Task = { ...task, _id: Date.now().toString(), completed: false };
    this.mockTasks.push(newTask);
    return of(newTask).pipe(delay(500));
  }

  updateTask(id: string, updates: Partial<Task>): Observable<Task> {
    const index = this.mockTasks.findIndex(t => t._id === id);
    if (index > -1) {
      this.mockTasks[index] = { ...this.mockTasks[index], ...updates };
    }
    return of(this.mockTasks[index]).pipe(delay(500));
  }

  deleteTask(id: string): Observable<void> {
    this.mockTasks = this.mockTasks.filter(t => t._id !== id);
    return of(void 0).pipe(delay(500));
  }

  toggleCompleted(id: string): Observable<Task> {
    const task = this.mockTasks.find(t => t._id === id);
    if (task) {
      task.completed = !task.completed;
    }
    return of(task!).pipe(delay(500));
  }

  mapToEvents(tasks: Task[]): CalendarEvent[] {
    return tasks.map(task => ({
      start: new Date(task.dueDate),
      title: `${task.title} ${task.completed ? '✓' : ''}`,
      color: colors[task.priority as keyof typeof colors],
      meta: { task },
      allDay: false,
      draggable: true
    }));
  }
}