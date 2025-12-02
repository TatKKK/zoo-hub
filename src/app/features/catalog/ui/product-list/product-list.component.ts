import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { ProductListItemDto } from '../../../../api/dto/product/product-list-item.dto';
import { ProductsApiService } from '../../../../api/services/products-api.service';
import { CurrencyPipe } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DataViewModule } from 'primeng/dataview';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, ProgressSpinnerModule, DataViewModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
protected api = inject(ProductsApiService);

  @Input() products: ProductListItemDto[] = [];
  @Input() loading = false;

  @Output() productClicked = new EventEmitter<ProductListItemDto>();

  getProductImage(product: ProductListItemDto): string {
    return this.api.normalizeImage(product.thumbnailUrl, 'products');
  }

  onProductClick(product: ProductListItemDto): void {
    this.productClicked.emit(product);
  }

  trackById(_index: number, product: ProductListItemDto): string | number {
    return (product as any).id ?? _index;
  }

 searchTerm = '';

get filteredProducts() {
  return this.products.filter(p =>
    p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

}
