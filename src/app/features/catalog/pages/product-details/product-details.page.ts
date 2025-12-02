import { Component, inject, OnInit } from '@angular/core';
import { ProductsApiService } from '../../../../api/services/products-api.service';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailsDto } from '../../../../api/dto/product/product-details.dto';
import { CurrencyPipe } from '@angular/common';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-details.page.html',
  styleUrl: './product-details.page.css',
})
export class ProductDetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  protected api = inject(ProductsApiService);

  product: ProductDetailsDto | null = null;
  loading = true;

  // index of currently shown image
  activeImageIndex = 0;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.loading = false;
      return;
    }

    this.api.getById(id).subscribe({
      next: (p) => {
        this.product = p;
        this.loading = false;
        this.activeImageIndex = 0;
      },
      error: (err) => {
        console.error('Failed to load product', err);
        this.loading = false;
      },
    });
  }

  // Use backend images if available, otherwise fall back to thumbnail
  get imageList(): string[] {
    if (!this.product) return [];
    if (this.product.imageUrls && this.product.imageUrls.length > 0) {
      return this.product.imageUrls;
    }
    return this.product.thumbnailUrl ? [this.product.thumbnailUrl] : [];
  }

  // Main image currently visible
  get mainImageUrl(): string {
    const images = this.imageList;
    if (images.length === 0) {
      return this.api.normalizeImage(null, 'products');
    }

    const idx = Math.min(this.activeImageIndex, images.length - 1);
    return this.api.normalizeImage(images[idx], 'products');
  }

  setActiveImage(index: number): void {
    this.activeImageIndex = index;
  }

  prevImage(): void {
    const images = this.imageList;
    if (images.length <= 1) return;

    this.activeImageIndex =
      (this.activeImageIndex - 1 + images.length) % images.length;
  }

  nextImage(): void {
    const images = this.imageList;
    if (images.length <= 1) return;

    this.activeImageIndex =
      (this.activeImageIndex + 1) % images.length;
  }

  // Helper for thumbnails
  normalizeThumb(url: string | null | undefined): string {
    return this.api.normalizeImage(url ?? null, 'products');
  }}

