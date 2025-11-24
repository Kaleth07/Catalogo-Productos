import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Output() productDeleted = new EventEmitter<number>();

  deleteProduct(id: number): void {
    this.productDeleted.emit(id);
  }
}