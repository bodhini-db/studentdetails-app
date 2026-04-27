import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from './student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  selector: 'app-student',
  imports: [CommonModule],
  templateUrl: './student.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .student-page {
      width: 100%;
      padding: 1.5rem;
      box-sizing: border-box;
    }

    h2, h3 {
      text-align: center;
      color: #2c3e50;
    }

    h2 {
      margin-bottom: 2rem;
    }

    h3 {
      margin-top: 1.5rem;
      margin-bottom: 1rem;
    }

    section {
      background-color: #f8f9fa;
      padding: 1.5rem;
      border-radius: 4px;
    }

    label {
      font-weight: bold;
      color: #2c3e50;
      display: block;
      margin-top: 0.75rem;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      margin-top: 0.5rem;
      margin-bottom: 0.75rem;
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
      margin-top: 1rem;
    }

    button:hover {
      background-color: #2980b9;
    }

    table {
      width: 100%;
      margin-top: 1rem;
      border-collapse: collapse;
    }

    th {
      background-color: #34495e;
      color: white;
      padding: 0.75rem;
      text-align: left;
    }

    td {
      padding: 0.75rem;
      border-bottom: 1px solid #bdc3c7;
    }

    tr:nth-child(even) {
      background-color: #ecf0f1;
    }

    tr:hover {
      background-color: #d5dbdb;
    }
  `]
})
export class StudentComponent {

  rollNumber = signal('');
  name = signal('');
  age = signal('');
  course = signal('');
  email = signal('');

  constructor(private studentService: StudentService, private snackBar: MatSnackBar) {
    this.studentService.loadStudents();
  }

  get students() {
    return this.studentService.students;
  }

  addStudent() {
    const name = this.name()?.trim();
    const age = this.age()?.trim();
    const course = this.course()?.trim();
    const email = this.email()?.trim();

    if (!name || !age || !course || !email) {
      this.snackBar.open('All fields are required ⚠️', '', {
        duration: 3000,
        panelClass: ['snack-error']
      });
      return;
    }

    const rollNumber = this.rollNumber()
      ? Number(this.rollNumber())
      : undefined;

    const payload = { rollNumber, name, age: Number(age), course, email };

    this.studentService.add(payload).subscribe({
      next: () => {
        this.studentService.loadStudents();
        this.clearForm();
        this.snackBar.open('Student added successfully ✅', '', {
          duration: 3000,
          panelClass: ['snack-success']
        });
      },
      error: err => {
        console.error('Add student failed', err);
        this.snackBar.open('Failed to add student ❌', '', {
          duration: 3000,
          panelClass: ['snack-error']
        });
      }
    });
  }

  deleteStudent(id: number) {
    this.studentService.remove(id).subscribe({
      next: () => {
        this.studentService.loadStudents();
        this.snackBar.open('Student deleted successfully ✅', '', {
          duration: 3000,
          panelClass: ['snack-success']
        });
      },
      error: err => {
        console.error('Delete failed', err);
        this.snackBar.open('Failed to delete student ❌', '', {
          duration: 3000,
          panelClass: ['snack-error']
        });
      }
    });
  }

  private clearForm() {
    this.rollNumber.set('');
    this.name.set('');
    this.age.set('');
    this.course.set('');
    this.email.set('');
  }
}