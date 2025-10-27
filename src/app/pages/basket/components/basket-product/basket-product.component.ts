import {Component, inject, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {BasketProduct} from '../../../../types/products';
import {BasketService} from '../../../../services/basket.service';

@Component({
  selector: 'app-basket-product',
  imports: [CommonModule],
  templateUrl: './basket-product.component.html',
  styleUrl: './basket-product.component.scss'
})
export class BasketProductComponent {
  private basketService = inject(BasketService);
  @Input() product: BasketProduct | null = null;


  removeProduct() {
    if(!this.product) return
    this.basketService.removeProduct(this.product.id);
  }

  incrementAmount() {
    if(!this.product) return
    this.basketService.incrementProduct(this.product.id)
  }

  decrementAmount() {
    if(!this.product) return
    this.basketService.decrementProduct(this.product.id)
  }

}
