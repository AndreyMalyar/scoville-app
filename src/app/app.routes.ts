import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { authGuard } from './guards/auth.guard';
import { AccountComponent } from './pages/account/account.component';

export const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch: 'full'},
  {path: 'home', component: ProductsComponent},
  {path: 'product/:id',
      loadComponent: () => import('./pages/product/product.component').then(m => m.ProductComponent),
  },
  {path: 'basket',
      loadComponent: () => import('./pages/basket/basket.component').then(m => m.BasketComponent),
      canActivate: [authGuard]
  },
  {path: 'account',
      loadComponent: () => import('./pages/account/account.component').then(m => m.AccountComponent),
      canActivate: [authGuard]
  },
  {path: 'login',
      loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
  },
  {path: 'register',
      loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent),
  },
  {path: '**', component: NotFoundComponent},

];
