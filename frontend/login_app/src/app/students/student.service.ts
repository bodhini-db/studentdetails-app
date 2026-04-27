import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from './student.model';
import { StudentCreate } from './student-create.model';
import { StudentDelete } from './student-delete.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:5239/api/Students';

  students = signal<Student[]>([]);

  constructor(private http: HttpClient) {}

  // ✅ POST → GET ALL
  loadStudents() {
    this.http.post<Student[]>(`${this.apiUrl}/student_GetAll`, {})
      .subscribe({
        next: data => this.students.set(data),
        error: err => console.error('GetAll failed', err)
      });
  }

  // ✅ POST → ADD
  add(student: StudentCreate) {
    return this.http.post(`${this.apiUrl}/student_Add`, student, { responseType: 'text' });
  }

  // ✅ POST → DELETE (query string id)
  remove(id: number) { 
  return this.http.post(
    `${this.apiUrl}/student_delete`,
    { id }, // ✅ JSON body
    { responseType: 'text' }
  );
}
}
// student.id !== studentId
// If IDs don’t match → keep student
// If IDs match → remove student