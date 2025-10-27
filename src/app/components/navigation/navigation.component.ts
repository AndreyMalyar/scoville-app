import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navigation',
  imports: [NgFor, RouterLink],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  list = [
    { name: 'Products', link: '/home'},
    { name: 'Pain Guides', link: '/404'},
    { name: 'Community', link: '/404'},
    { name: 'Resources', link: '/404'},
    { name: 'Contact', link: '/404'},
  ];
  showDropdown = false

  constructor(private router: Router, private authService: AuthService) {  }

  get user() {
    return this.authService.user;
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }


}
