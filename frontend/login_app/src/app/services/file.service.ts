import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class FileService {
  private apiUrl = 'http://localhost:5239/api/file';

  constructor(private http: HttpClient) {}

  uploadFile(data: any) {
    return this.http.post(`${this.apiUrl}/upload`, data);
  }
}