import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ImageModule } from 'primeng/image';

@Component({
  selector: 'app-banner',
  imports: [ImageModule],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css',
})
export class BannerComponent {
  private router = inject(Router);

 scrollToContent(): void {
    const el = document.getElementById('shop-by-category');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goToPet(pet: string): void {
    this.router.navigate(['/shop', 'pet', pet]);
  }

}
