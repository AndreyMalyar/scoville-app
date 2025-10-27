import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-account',
  imports: [],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss'
})
export class AccountComponent {
  user: any = null;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.user = this.authService.user
  }


  logOut() {
    this.authService.logOut();
    this.router.navigate(['/home']);
  }

  async deleteAccount() {
    const result = await this.authService.deleteAccount(this.user.id);
    if(result.type === 'success') {
      this.router.navigate(['/home']);
    }

  }
}
