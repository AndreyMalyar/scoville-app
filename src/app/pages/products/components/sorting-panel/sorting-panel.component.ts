import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sorting-panel',
  imports: [CommonModule],
  templateUrl: './sorting-panel.component.html',
  styleUrl: './sorting-panel.component.scss'
})
export class SortingPanelComponent {
  activeSort: string = 'new';

  @Output() sortChange = new EventEmitter<string>();

  setSort(sort: string) {
    this.activeSort = sort;
    this.sortChange.emit(sort);
  }
}
