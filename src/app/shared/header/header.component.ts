import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  loggedInUser: any;
  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    console.log(userData);
    if (userData) {
      console.log(userData)
      this.loggedInUser = JSON.parse(userData);
    }

    this.authService.currentUser$.subscribe(user => {
      this.loggedInUser = user;
    });

  }


  logout() {
    this.authService.logout();
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
    localStorage.clear();
  }

  clickProfile() {
    console.log("profile")
  }

}
