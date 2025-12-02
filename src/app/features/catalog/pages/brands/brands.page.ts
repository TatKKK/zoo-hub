import { Component, inject} from '@angular/core';
import { BrandsApiService } from '../../../../api/services/brands-api.service';
import { BrandDto } from '../../../../api/dto/brand/brand.dto';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-brands',
  imports: [CommonModule, CardModule, TagModule, ButtonModule, SkeletonModule],
  templateUrl: './brands.page.html',
  styleUrl: './brands.page.css',
})
export class BrandsPage {
  private brandsApi = inject(BrandsApiService);
  private router = inject(Router);

  brands: BrandDto[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.brandsApi.list().subscribe({
      next: (data) => {
        this.brands = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load brands at the moment.';
        this.loading = false;
      }
    });
  }

  toLogoUrl(brand: BrandDto): string {
    return this.brandsApi.getSafeImage((brand as any).imageUrl ?? (brand as any).logoUrl);
  }
goToBrand(brand: BrandDto): void {
  this.router.navigate(['/shop/brand', brand.id]);
}

}