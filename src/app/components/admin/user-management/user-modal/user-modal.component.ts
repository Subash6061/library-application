import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-modal',
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.scss']
})
export class UserModalComponent {

userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private dialogRef: MatDialogRef<UserModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.userForm = this.fb.group({
      name: [data.user ? data.user.name : '', Validators.required],
      email: [data.user ? data.user.email : '', [Validators.required, Validators.email]],
      password: [data.user ? data.user.password : '', Validators.required],
      role: [data.user ? data.user.role : '', Validators.required]
    });

    // If editing, password should not be editable
    if (data.mode === 'edit') {
      this.userForm.get('password')?.disable();
    }
  }

  save() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    if (this.data.mode === 'add') {
      this.userService.addUser(this.userForm.value).subscribe(() => {
        Swal.fire('Success', 'User added successfully', 'success');
        this.dialogRef.close(this.userForm.value);
      });
    } else {
      this.userService.editUser(this.data.user.id, this.userForm.value).subscribe(() => {
        Swal.fire('Success', 'User updated successfully', 'success');
        this.dialogRef.close(this.userForm.value);
      });
    }
  }
}
