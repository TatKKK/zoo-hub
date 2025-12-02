import { Component, OnInit, inject } from '@angular/core';
import { BrandsApiService } from '../../../../api/services/brands-api.service';
import { BrandDto } from '../../../../api/dto/brand/brand.dto';
import { signal } from '@angular/core';

import { CarouselModule } from 'primeng/carousel';
@Component({
  selector: 'app-brands-list',
  imports: [CarouselModule],
  templateUrl: './brands-list.component.html',
  styleUrl: './brands-list.component.css',
})
export class BrandsListComponent {
    private brandsApi = inject(BrandsApiService);

  brands = signal<BrandDto[] | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.brandsApi.list().subscribe({
      next: data => {
        this.brands.set(data);
        this.loading.set(false);
      },
      error: err => {
        console.error('Failed to load brands', err);
        this.error.set('Could not load brands. Please try again later.');
        this.loading.set(false);
      }
    });
  }

  toImageUrl(url?: string | null): string {
    return this.brandsApi.getSafeImage(url);
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    target.src = this.brandsApi.getSafeImage();
  }

  navigateToWebsite(url?: string | null): void {
    if (url) {
      window.open(url, '_blank');
    }
  }
}


