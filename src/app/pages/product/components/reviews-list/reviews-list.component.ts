import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ReviewType } from '../../../../types/products';
import { ProductsService } from '../../../../services/products.service';
import { ReviewCardComponent } from '../review-card/review-card.component';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-reviews-list',
  imports: [NgFor, ReviewCardComponent],
  templateUrl: './reviews-list.component.html',
  styleUrl: './reviews-list.component.scss'
})
export class ReviewsListComponent {
  randomReviews: ReviewType[] = []

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    this.loadRandomReviews()
  }

  loadRandomReviews(): void {
    this.productsService.getReviews().subscribe(reviews => {
      this.randomReviews = this.getRandomItems(reviews, 3);
    })
  }

  getRandomItems(array: ReviewType[], count: number): ReviewType[] {
    const shuffled = [...array].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count);
  }

}
