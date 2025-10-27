import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

const USER_TOKEN = 'user-token'
const API_URL = 'http://localhost:3000/users'

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token = ''
  user: any | null = null

  constructor(private http: HttpClient) { }

  getToken() {
    return this.token
  }

  async findUser(data: {email: string, password: string}) {
    try {
      const users: any[] = await firstValueFrom(
        this.http.get<any[]>(`${API_URL}?email=${data.email}`)
      );

      const user = users[0];

      if(!user) {
        return {
          type: 'error',
          data: 'User not found',
        }
      }

      const isCorrectPassword = user.password === data.password;
      if(!isCorrectPassword) {
        return {
          type: 'error',
          data: 'Wrong password',
        }
      } else {
        this.getUser(user.token)
        return {
          type: 'success',
          data: user.token,
        }
      }

    } catch (error) {
      return {
        type: 'error',
        data: 'Server Error',
      }
    }
  }

  async getUser(token: string) {
    try {
      const users: any[] = await firstValueFrom(
        this.http.get<any[]>(`${API_URL}?token=${token}`)
      )

      const user = users[0];

      this.token = token;
      localStorage.setItem( USER_TOKEN, token )

      if (user) this.user = user
    } catch (error) {
      console.log('Error getting user:', error);
    }

  }

  checkToken() {
    const token = localStorage.getItem( USER_TOKEN )

    if(token){
      this.getUser(token)
    }
  }

  logOut() {
    this.token = ''
    this.user = null
    localStorage.removeItem( USER_TOKEN )
  }

  async register(data: {name: string, email: string, password: string}) {
    try {
      // Проверяем, существует ли пользователь с таким email
      const existingUsers: any[] = await firstValueFrom(
        this.http.get<any[]>(`${API_URL}?email=${data.email}`)
      )

      if(existingUsers.length > 0){
        return {
          type: 'error',
          data: 'User with this email already exists',
        }
      }

      // Создаем нового пользователя
      const newUser = {
        name: data.name,
        email: data.email,
        password: data.password,
        token: this.generateToken()
      }

      const createdUser: any = await firstValueFrom(
        this.http.post<any>(API_URL, newUser)
      );

      this.getUser(createdUser.token)

      return {
        type: 'success',
        data: createdUser.token,
      }
    } catch (error) {
      return {
        type: 'error',
        data: 'Server Error',
      }
    }
  }

  private generateToken(): string {
    const isoDate = new Date().toISOString();
    const randomStr = Math.random().toString(36).slice(2, 9);
    return `token_${isoDate}_${randomStr}`;
  }

  async getUserByEmail(email: string) {
    try {
      const user: any[] = await firstValueFrom(
        this.http.get<any>(`${API_URL}?email=${email}`)
      );
      return user[0] || null;
    } catch (error) {
      return null
    }
  }

  async deleteAccount(userId: number) {
    try {
      await firstValueFrom(
        this.http.delete(`${API_URL}/${userId}`)
      )

      this.token = ''
      this.user = null
      localStorage.removeItem( USER_TOKEN )

      return { type: 'success'}
    } catch (error) {
      return { type: 'error', data: 'Failed to delete account' }
    }
  }

}
