import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../../models/task.model';
import { CalendarEvent } from 'angular-calendar';

export const colors = {
  low: { primary: '#d4edda', secondary: '#155724' },  // Xanh lá
  medium: { primary: '#fff3cd', secondary: '#856404' },  // Vàng
  high: { primary: '#f8d7da', secondary: '#721c24' }  // Đỏ
};

@Injectable({ providedIn: 'root' })
export class TaskService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/tasks`);
  }

  createTask(task: Omit<Task, '_id'>): Observable<Task> {
    return this.http.post<Task>(`${this.apiUrl}/tasks`, task);
  }

  updateTask(id: string, updates: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/tasks/${id}`, updates);
  }

  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tasks/${id}`);
  }

  toggleCompleted(id: string): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/tasks/${id}/toggle`, {});
  }

  mapToEvents(tasks: Task[]): CalendarEvent[] {
    return tasks.map(task => ({
      start: new Date(task.dueDate),
      title: `${task.title} ${task.completed ? '✓' : ''}`,
      color: colors[task.priority as keyof typeof colors],
      meta: { task },
      allDay: false,
      resizable: { beforeStart: true, afterEnd: true },
      draggable: true
    }));
  }
}