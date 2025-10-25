import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CalendarEvent, CalendarEventTimesChangedEvent } from 'angular-calendar';  // Bỏ CalendarView enum, bỏ MonthViewDay
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { enUS } from 'date-fns/locale';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TaskService, colors } from '../../../core/services/task';
import { Task } from '../../../models/task';
import { CreateTaskDialogComponent } from '../../../shared/create-task-dialog/create-task-dialog';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-calendar-dashboard',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CalendarModule, MatSidenavModule, MatToolbarModule, MatButtonModule,
    MatIconModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatListModule, MatCardModule,
    MatDialogModule, MatSnackBarModule
  ],
  providers: [DatePipe, { provide: DateAdapter, useFactory: adapterFactory, deps: [] }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-dashboard.html',
  styleUrls: ['./calendar-dashboard.css']
})
export class CalendarDashboardComponent implements OnInit {
  view: string = 'month';  // Fix: String thay enum để template resolve
  viewDate: Date = new Date();
  events: CalendarEvent[] = [];
  tasks: Task[] = [];
  priorityFilter = '';
  searchTerm = '';

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    public dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.events = this.taskService.mapToEvents(tasks);
      },
      error: (err) => this.snackBar.open('Lỗi tải tasks: ' + err.message, 'OK', { duration: 3000 })
    });
  }

  eventTimesChanged({ event, newStart, newEnd }: CalendarEventTimesChangedEvent): void {
    event.start = newStart;
    this.taskService.updateTask(event.meta.task._id!, { dueDate: newStart }).subscribe({
      next: () => {
        this.loadEvents();
        this.snackBar.open('Cập nhật thời hạn thành công!', 'OK', { duration: 2000 });
      },
      error: (err) => this.snackBar.open('Lỗi cập nhật: ' + err.message, 'OK', { duration: 3000 })
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateTaskDialogComponent, { width: '400px' });
    dialogRef.afterClosed().subscribe((result: Task) => {
      if (result) {
        this.taskService.createTask(result).subscribe({
          next: () => {
            this.loadEvents();
            this.snackBar.open('Tạo task thành công!', 'OK', { duration: 2000 });
          },
          error: (err) => this.snackBar.open('Lỗi tạo task: ' + err.message, 'OK', { duration: 3000 })
        });
      }
    });
  }

  setView(view: string): void {  // Fix: Param string
    this.view = view;
  }

  dayClicked(event: any): void {  // Fix: Type any để tránh strict type error (simplify cho prototype)
    console.log('Tạo task cho ngày:', event.date || event.day.date);
  }

  handleEventClick(event: any): void {  // Fix: Type any
    console.log('Edit task:', event.event.meta.task);
  }

  filterTasks(): void {
    let filtered = this.tasks;
    if (this.priorityFilter) {
      filtered = filtered.filter(task => task.priority === this.priorityFilter);
    }
    if (this.searchTerm) {
      filtered = filtered.filter(task => task.title.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    this.tasks = filtered;
  }

  toggleTask(task: Task): void {
    this.taskService.toggleCompleted(task._id!).subscribe({
      next: (updatedTask) => {
        task.completed = updatedTask.completed;
        this.loadEvents();
        this.snackBar.open('Cập nhật trạng thái thành công!', 'OK', { duration: 2000 });
      },
      error: (err) => this.snackBar.open('Lỗi cập nhật: ' + err.message, 'OK', { duration: 3000 })
    });
  }

  deleteTask(id: string): void {
    if (confirm('Xóa task này?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadEvents();
          this.snackBar.open('Xóa task thành công!', 'OK', { duration: 2000 });
        },
        error: (err) => this.snackBar.open('Lỗi xóa: ' + err.message, 'OK', { duration: 3000 })
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}