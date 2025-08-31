import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  public email: string = '';
  public password: string = '';
  errorMessage: string = '';

  loginForm!: FormGroup;
  response: Array<any> = [];
  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
        localStorage.clear();
  }

  goToSignUp() {
    this.router.navigate(['/sign-up']);
  }

  onLogin() {
    this.authService.login(this.loginForm.value.email, this.loginForm.value.password).subscribe({
      next: (user) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.authService.setCurrentUser(user);
        Swal.fire({
          title: `Welcome ${user.name}`,
          text: 'You have successfully logged in.',
          icon: 'success',

        });


        if (user.role === 'ADMIN') {
          this.router.navigate(['/admin/dashboard']);
        } else if (user.role == 'USER') {
          this.router.navigate(['/user/userDashboard']);
        }
      },
      error: (err) => {
        this.errorMessage = 'Invalid email or password';
        Swal.fire({
          title: 'Login Failed',
          text: 'Invalid email or password',
          icon: 'error',
        });

      }
    });
  }

}
