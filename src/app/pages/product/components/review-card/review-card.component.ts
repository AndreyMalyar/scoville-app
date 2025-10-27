import {Component, Input} from '@angular/core';
import { ReviewType } from '../../../../types/products';
import { StarRatingComponent } from '../star-rating/star-rating.component';

@Component({
  selector: 'app-review-card',
  imports: [StarRatingComponent],
  templateUrl: './review-card.component.html',
  styleUrl: './review-card.component.scss'
})
export class ReviewCardComponent {

  @Input() review?: ReviewType;
}
