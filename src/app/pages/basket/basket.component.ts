import {Component, inject, OnInit, OnDestroy } from '@angular/core';
import {Subscription} from 'rxjs';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {BasketService} from '../../services/basket.service';
import {BasketProduct} from '../../types/products';
import { BasketProductComponent } from './components/basket-product/basket-product.component';

@Component({
  selector: 'app-basket',
  imports: [CommonModule, BasketProductComponent],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss'
})
export class BasketComponent implements OnInit, OnDestroy {
  products: BasketProduct[] = [];
  total: number = 0;
  user: any = null;
  private basketSubscription?: Subscription;


  constructor(
    private basketService: BasketService,
    private location: Location,
    private router: Router,
    private authService: AuthService,
  ) { }

  ngOnInit() {
    this.user = this.authService.user

    this.basketSubscription = this.basketService.basket$.subscribe(basket => {
      this.products = basket;
      this.calculateTotal()
    })
  }

  ngOnDestroy() {
    this.basketSubscription?.unsubscribe();
  }

  calculateTotal(): void {
    this.total = this.products.reduce((sum, product) => {
      return sum + (product.price * product.amount);
    }, 0);
  }

  goBack() {
    this.location.back();
  }

  goToProducts() {
    this.router.navigate(['/home'])
  }

  goToCheckout() {
    alert('Payment successful! Your order is being processed 🎉');
    this.basketService.clearBasket();
    this.router.navigate(['/home'])
  }

}
