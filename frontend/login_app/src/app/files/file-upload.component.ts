import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';

interface FileItem {
  id: number;
  fileName: string;
  fileType: string;
  uploadedAt: string;
  base64Data: string;
}

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.css'
})
export class FileUploadComponent implements OnInit {

  selectedFile: File | null = null;
  statusMessage = '';
  isUploading = false;
  files: FileItem[] = [];
  isLoadingFiles = false;

  // modal
  previewUrl: SafeResourceUrl | null = null;
  previewType: string = '';
  previewName: string = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef, private sanitizer: DomSanitizer, private snackBar: MatSnackBar) { }

  ngOnInit() {
    this.loadFiles();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const fileSizeMB = file.size / 1024;
      if (fileSizeMB > 5) {
        this.snackBar.open('File should be less than 5MB ❌', '', { duration: 3000 });
        input.value = '';
        this.selectedFile = null;
        return;
      }

      this.selectedFile = file;
      this.statusMessage = 'File is ready to upload';
    }
  }

  viewSelectedFile() {
    if (!this.selectedFile) return;

    const url = URL.createObjectURL(this.selectedFile);
    this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.previewType = this.selectedFile.type;
    this.previewName = this.selectedFile.name;
    this.cdr.detectChanges();
  }

  uploadFile() {
    if (!this.selectedFile) {
      this.statusMessage = 'Please select a file first';
      return;
    }

    this.isUploading = true;
    this.statusMessage = 'Uploading...';

    const file = this.selectedFile;
    const reader = new FileReader();

    reader.onload = () => {
      const base64Data = (reader.result as string).split(',')[1];

      const payload = {
        fileName: file.name,
        fileType: file.type,
        base64Data: base64Data
      };

      this.http.post('http://localhost:5239/api/file/upload', payload, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
        responseType: 'text'
      }).subscribe({
        next: () => {
          this.isUploading = false;
          this.statusMessage = 'File uploaded successfully ✅';
          this.snackBar.open('File uploaded successfully ✅', '', { duration: 3000 },);
          this.selectedFile = null;
          this.loadFiles();
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.isUploading = false;
          this.snackBar.open('Upload failed. Please try again.', 'Error', { duration: 3000 });  // 🔧
          this.statusMessage = 'Upload failed ❌';
          this.cdr.detectChanges();
        }

      });
    };

    reader.readAsDataURL(file);
  }

  loadFiles() {
    this.isLoadingFiles = true;
    this.http.post<FileItem[]>('http://localhost:5239/api/file/getall', {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }).subscribe({
      next: (data) => {
        this.files = data;
        this.isLoadingFiles = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoadingFiles = false;
        this.cdr.detectChanges();
      }
    });
  }

  // 🔧 opens file in modal inside the app
  viewFile(file: FileItem) {
    const blob = this.base64ToBlob(file.base64Data, file.fileType);
    const url = URL.createObjectURL(blob);
    this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url); // 🔧
    this.previewType = file.fileType;
    this.previewName = file.fileName;
    this.cdr.detectChanges();
  }

  // 🔧 downloads the file
  downloadFile(file: FileItem) {
    const blob = this.base64ToBlob(file.base64Data, file.fileType);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  closePreview() {
    this.previewUrl = null;
    this.previewType = '';
    this.previewName = '';
  }

  // shared helper
  private base64ToBlob(base64: string, type: string): Blob {
    const byteChars = atob(base64);
    const byteArray = new Uint8Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      byteArray[i] = byteChars.charCodeAt(i);
    }
    return new Blob([byteArray], { type });
  }

  getFileIcon(fileType: string): string {
    if (fileType.includes('pdf')) return 'picture_as_pdf';
    if (fileType.includes('image')) return 'image';
    if (fileType.includes('word')) return 'description';
    if (fileType.includes('excel') || fileType.includes('sheet')) return 'table_chart';
    return 'insert_drive_file';
  }
}