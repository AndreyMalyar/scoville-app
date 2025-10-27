import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { HeaderComponent} from './components/header/header.component';
import { FiltersComponent } from './components/filters/filters.component';
import { ProductsService } from '../../services/products.service';
import { Subscription } from 'rxjs';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductType } from '../../types/products';
import { SortingPanelComponent } from './components/sorting-panel/sorting-panel.component';


@Component({
  selector: 'app-products',
  imports: [HeaderComponent, FiltersComponent, ProductCardComponent, NgFor, SortingPanelComponent, ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  products: ProductType[] = []
  isLoading = true;
  error: string | null = null;
  productsSub: Subscription | undefined;
  originalProducts: ProductType[] = [];

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    this.productsSub = this.productsService.getProducts().subscribe({
      next: (data) => {
        this.productsService.setProducts(data)
        this.products = this.productsService.products
        this.originalProducts = [...this.products];

        this.isLoading = false
      },
      error: (err) => {
        this.error = 'Не удалось загрузить данные'
        this.isLoading = false;
        console.error('Произошла ошибка', err)
      },
      complete: () => {
        console.log('Загрузка данных завершена')
      }
    })
  }

  ngOnDestroy() {
    if (this.productsSub) {
      this.productsSub.unsubscribe();
    }
  }

  onSortChange(sort: string) {
    switch(sort) {
      case 'new':
        this.products = [...this.originalProducts]; // Исходный порядок
        break;
      case 'price-low':
        this.products = [...this.products].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.products = [...this.products].sort((a, b) => b.price - a.price);
        break;
    }
  }

}
