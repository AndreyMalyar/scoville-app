import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {BasketProduct, ProductType} from '../types/products';

@Injectable({
  providedIn: 'root'
})
export class BasketService {
  private basketSubject = new BehaviorSubject<BasketProduct[]>([]);

  basket$ = this.basketSubject.asObservable();

  get basket(): BasketProduct[] {
    return this.basketSubject.value
  }

  private updateBasket(newBasket: BasketProduct[]) {
    this.basketSubject.next(newBasket);
  }

  addToBasket(product: ProductType) {
    const existingProduct = this.basket.find(item => item.id === product.id)

    if (existingProduct) {
      existingProduct.amount++;
      existingProduct.totalPrice = existingProduct.amount * existingProduct.price
    } else {
      const basketProduct: BasketProduct = {
        ...product,
        amount: 1,
        totalPrice: product.price
      };
      this.updateBasket([...this.basket, basketProduct]);
      return
    }

    this.updateBasket([...this.basket])
  }

  incrementProduct(productId: number) {
    const product = this.basket.find(p => p.id === productId);
    if(product) {
      product.amount++
      product.totalPrice = product.amount * product.price
      this.updateBasket([...this.basket]);
    }
  }

  decrementProduct(productId: number) {
    const product = this.basket.find(p => p.id === productId);
    if(!product) return

    if(product.amount > 1) {
      product.amount--;
      product.totalPrice = product.amount * product.price
      this.updateBasket([...this.basket]);
    } else {
      this.removeProduct(productId);
    }
  }

  removeProduct(productId: number) {
    const newBasket = this.basket.filter(item => item.id !== productId)
    this.updateBasket(newBasket)
  }

  clearBasket() {
    this.basketSubject.next([])
  }
}
