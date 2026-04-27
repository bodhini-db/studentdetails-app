import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .todo-container {
      width: 100%;
      padding: 1.5rem;
      box-sizing: border-box;
    }

    h3 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 1.5rem;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #bdc3c7;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }

    button {
      width: 100%;
      padding: 0.75rem;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
    }

    button:hover {
      background-color: #2980b9;
    }

    ul {
      list-style: none;
      padding: 0;
      margin-top: 1.5rem;
    }

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background-color: #f8f9fa;
      margin-bottom: 0.5rem;
      border-radius: 4px;
    }

    li button {
      width: auto;
      padding: 0.5rem 0.75rem;
      background-color: transparent;
      color: red;
      font-size: 1.2rem;
    }

    li button:hover {
      background-color: #ffe6e6;
    }
  `]
})
export class TodoComponent implements OnInit {

  task = signal('');
  todos = signal<{ id: number; task: string }[]>([]);

  apiUrl = 'http://localhost:5239/api/todo';
  apiBase = 'http://localhost:5239/api/Todo';

  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.http.post<any[]>(`${this.apiBase}/tasks_getall`, {})
      .subscribe({
        next: (res) => this.todos.set(res),
        error: (err) => console.error('Error loading todos', err)
      });
  }

  addTask() {
    const value = this.task().trim();

    if (!value) {
      this.snackBar.open('Add task before adding ⚠️', '', {
        duration: 3000,
        panelClass: ['snack-error']
      });
      return;
    }

    this.http.post(`${this.apiBase}/tasks_add`, { task: value })
      .subscribe({
        next: () => {
          this.task.set('');
          this.loadTodos();
          this.snackBar.open('Task added successfully ✅', '', {
            duration: 3000,
            panelClass: ['snack-success']
          });
        },
        error: (err) => {
          console.error('Error adding task', err);
          this.snackBar.open('Failed to add task ❌', '', {
            duration: 3000,
            panelClass: ['snack-error']
          });
        }
      });
  }

  removeTask(id: number) {
    this.http.post(`${this.apiBase}/tasks_delete`, { id: id })
      .subscribe({
        next: () => {
          this.loadTodos();
          this.snackBar.open('Task deleted successfully ✅', '', {
            duration: 3000,
            panelClass: ['snack-success']
          });
        },
        error: (err) => {
          console.error('Error deleting task', err);
          this.snackBar.open('Failed to delete task ❌', '', {
            duration: 3000,
            panelClass: ['snack-error']
          });
        }
      });
  }
}