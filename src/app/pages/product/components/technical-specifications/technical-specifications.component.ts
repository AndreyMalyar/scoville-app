import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Specifications } from '../../../../types/products';

@Component({
  selector: 'app-technical-specifications',
  imports: [CommonModule],
  templateUrl: './technical-specifications.component.html',
  styleUrl: './technical-specifications.component.scss'
})
export class TechnicalSpecificationsComponent {
  @Input() specifications: Specifications | undefined;

  isOpen = false;

  toggle():void {
    this.isOpen = !this.isOpen;
  }
}
