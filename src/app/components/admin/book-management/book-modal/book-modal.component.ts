import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { stringify } from 'querystring';
import { BookService } from 'src/app/services/book.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-modal',
  templateUrl: './book-modal.component.html',
  styleUrls: ['./book-modal.component.scss']
})
export class BookModalComponent {

  bookForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private dialogRef: MatDialogRef<BookModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.bookForm = this.fb.group({
      title: [data.book ? data.book.title : '', Validators.required],
      author: [data.book ? data.book.author : '', Validators.required],
      copies: [data.book ? data.book.copies : 5, [Validators.required, Validators.min(1)]],
    });
  }

  save() {
    console.log(this.bookForm.value);
    if (this.data.mode === 'add') {
      this.bookService.addBook(this.bookForm.value).subscribe(() => {
        Swal.fire('Success', 'Book added successfully', 'success');
        this.dialogRef.close(this.bookForm.value);
      });
    } else {
      const updatedBook = {
        id: String(this.data.book.id),
        ...this.bookForm.value         
      };

      this.bookService.editBook(this.data.book.id, updatedBook).subscribe(() => {
        Swal.fire('Success', 'Book updated successfully', 'success');
        this.dialogRef.close(updatedBook);
      });
    }
  }

}
