import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  user: User = {
    username: '',
    email: '',
    password: '',
    role: 'user'
  };
  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });

  }


  onSubmit() {
    this.authService.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.log('User registered:', res);
        Swal.fire({
          title: 'Registration Successful',
          text: 'You have successfully registered.',
          icon: 'success',

        });
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          title: 'Registration Failed',
          text: 'Please try again later.',
          icon: 'error',
        });
      }
    });
  }



}
