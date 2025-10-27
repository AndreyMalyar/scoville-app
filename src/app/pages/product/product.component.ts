import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import { Router } from '@angular/router';
import {ProductsService} from '../../services/products.service';
import { ProductType } from '../../types/products';
import {ActivatedRoute} from '@angular/router';
import {TechnicalSpecificationsComponent} from './components/technical-specifications/technical-specifications.component';
import { ReviewsListComponent } from './components/reviews-list/reviews-list.component';
import {BasketService} from '../../services/basket.service';

@Component({
  selector: 'app-product',
  imports: [
    CommonModule,
    TechnicalSpecificationsComponent,
    ReviewsListComponent,
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit {
  private router = inject(Router)
  product: ProductType | null = null
  productAmount: number = 0;

  constructor(
    private productService: ProductsService,
    private route: ActivatedRoute,
    private basketService: BasketService,
  ) {  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;

        this.updateProductAmount() //количество товара в корзине
      },
      error: (err) => {
        console.error(err);
      }
    })

    this.basketService.basket$.subscribe(() => {
       this.updateProductAmount();
    });
  }

  updateProductAmount() {
    if(!this.product) return
    const basketProduct = this.basketService.basket.find(item => item.id === this.product!.id)
    this.productAmount = basketProduct ? basketProduct.amount : 0
  }

  addToBasket() {
    if(!this.product) return
    this.basketService.addToBasket(this.product)
    this.updateProductAmount()
  }

  incrementAmount() {
    if(!this.product) return
    this.basketService.incrementProduct(this.product.id)
  }

  decrementAmount() {
    if(!this.product) return
    this.basketService.decrementProduct(this.product.id)
  }

  goToBasket() {
    this.router.navigate(['/basket'])
  }

  getTotalItemsInBasket() {
    return this.basketService.basket.length
  }

}
