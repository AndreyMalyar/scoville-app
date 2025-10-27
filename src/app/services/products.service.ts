import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of} from 'rxjs';
import { catchError } from 'rxjs/operators';
import {ProductType, ReviewType} from '../types/products';


@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private url = 'http://localhost:3000/peppers';
  private reviewsUrl = 'http://localhost:3000/reviews';

  products: ProductType[] = []

  constructor(private http: HttpClient) { }

  getProducts(): Observable<ProductType[]> {
    return this.http.get<ProductType[]>(this.url).pipe(
      catchError(error => {
        console.error('Ошибка загрузки товаров:', error);
        return of([])
      })
    )
  }

  setProducts(data: ProductType[]) {
    this.products = data;
  }

  getProductById(id: string | null): Observable<ProductType | null> {
    if(!id) return of(null);

    return this.http.get<ProductType>(`${this.url}/${id}`).pipe(
      catchError(err => {
        console.log('Ошибка загрузка товара: ', err);
        return of(null);
      })
    )
  }

  getReviews(): Observable<ReviewType[]> {
    return this.http.get<ReviewType[]>(this.reviewsUrl).pipe(
      catchError(error => {
        console.log('Ошибка загрузки отзывов:', error)
        return of([]);
      })
    )
  }

}
