import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, Location } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  userData = {
    name: '',
    email: '',
    password: '',
  };
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private location: Location,
  ) { }

  async onSubmit() {
    console.log('Регистрация: ', this.userData);

    const response = await this.authService.register(this.userData)

    if(response.type === 'error') {
      this.error = response.data;
    } else {
      this.error = '';

      this.router.navigate(['/home']);
    }
  }

}
