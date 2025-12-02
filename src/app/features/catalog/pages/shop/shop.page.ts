import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';

import { DataViewModule } from 'primeng/dataview';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputTextModule } from 'primeng/inputtext';
import { SelectButton } from 'primeng/selectbutton';
import { Tag } from 'primeng/tag';


import { ProductsApiService } from '../../../../api/services/products-api.service';
import { ProductListItemDto } from '../../../../api/dto/product/product-list-item.dto';



@Component({
  selector: 'app-shop',
  templateUrl: './shop.page.html',
  styleUrl: './shop.page.css',
  imports:[DataViewModule, ProgressSpinnerModule, SelectModule, ButtonModule, InputTextModule, 
    CurrencyPipe, FormsModule, CommonModule, SelectButton, Tag]
})
export class ShopPage implements OnInit {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private api = inject(ProductsApiService);

  // signals
  products = signal<ProductListItemDto[]>([]);
  loading = signal<boolean>(true);

   layout: 'list'| 'grid' = 'grid';

 options = ['list', 'grid'];

  // simple string, NOT a signal
  searchTerm = '';

  sortOptions = [
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
  ];
  // used in template as [value]="filteredProducts"
  get filteredProducts(): ProductListItemDto[] {
    const term = this.searchTerm.trim().toLowerCase();
    const items = this.products();

    if (!term) {
      return items;
    }

    return items.filter(p =>
      (p.name ?? '').toLowerCase().includes(term)
    );
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const categorySlug = params.get('categorySlug');
      const brandId = params.get('brandId');

      this.loadProducts({ categorySlug, brandId });
    });
  }

  private loadProducts(opts: { categorySlug: string | null; brandId: string | null }): void {
    this.loading.set(true);

    let source$: Observable<ProductListItemDto[]>;

    if (opts.categorySlug) {
      // /shop/category/:categorySlug
      source$ = this.api.getByCategory(opts.categorySlug);
    } else if (opts.brandId) {
      // /shop/brand/:brandId
      source$ = this.api.getByBrand(opts.brandId);
    } else {
      // /shop
      source$ = this.api.getAll();
    }

    source$.subscribe({
      next: (data) => {
        console.log('Products loaded', data); // debug
        this.products.set(data ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.products.set([]);
        this.loading.set(false);
      },
    });
  }

  // used by template (click handler in article)
  onProductClick(product: ProductListItemDto): void {
    this.router.navigate(['/product', product.id]);
  }

  // helper used in template for img src
  getProductImage(product: ProductListItemDto): string {
    return this.api.normalizeImage(product.thumbnailUrl, 'products');
  }
}
