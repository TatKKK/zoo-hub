import { Component, inject, Output, EventEmitter } from '@angular/core';
import { ProductListItemDto } from '../../../../api/dto/product/product-list-item.dto';
import { ProductsApiService } from '../../../../api/services/products-api.service';

import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-get-discounts',
  imports: [CurrencyPipe],
  templateUrl: './get-discounts.page.html',
  styleUrl: './get-discounts.page.css',
})
export class GetDiscountsPage { private api = inject(ProductsApiService);

  products: ProductListItemDto[] = [];
  loading = true;

   @Output() productClicked = new EventEmitter<ProductListItemDto>();

  ngOnInit(): void {
    this.api.getDiscounted().subscribe({
      next: (items) => {
        this.products = items;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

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