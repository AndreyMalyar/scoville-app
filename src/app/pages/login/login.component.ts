import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, Location } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  userData = {
    email: '',
    password: '',
  };
  error = ''

  constructor(
    private authService: AuthService,
    private router: Router,
    private location: Location,
  ) {}

  async onSubmit() {
    console.log('форма отправлена')
    console.log(this.userData)

    const response = await this.authService.findUser(this.userData)
    if(response.type === 'error') {
      this.error = response.data
    } else {
      this.error = ''
      if (window.history.length > 1) {
        this.location.back();
      } else {
        this.router.navigate(['/home']);
      }
    }
  }

  async forgotPassword() {
    alert('Check the developer console.')
    if (!this.userData.email) {
      this.error = 'Please enter your email first';
      return
    }

    const response = await this.authService.getUserByEmail(this.userData.email);

    if (response) {
      console.log('Password for', this.userData.email, ':', response.password);
    } else {
      console.log('A user with that password does not exist.')
    }
  }

}
