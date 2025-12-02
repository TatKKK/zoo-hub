import { Component, EventEmitter, OnInit, Output, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CategoriesApiService } from '../../../../api/services/categories-api.service';
import { CategoryDto } from '../../../../api/dto/category/catregory.dto';

@Component({
  selector: 'app-category-list',
  imports: [],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css',
})
export class CategoryListComponent implements OnInit {
  private api = inject(CategoriesApiService);
  private router = inject(Router);

  @Output() categorySelected = new EventEmitter<CategoryDto>();

  protected categories = signal<CategoryDto[]>([]);
  protected loading = signal(true);


  protected rootCategories = computed(() =>
    this.categories().filter(c => !c.parentId)
  );

  ngOnInit(): void {
    this.api.getAll().subscribe({
      next: (data) => {
        this.categories.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load categories', err);
        this.loading.set(false);
      },
    });
  }

  getCategoryImage(category: CategoryDto): string {
    const name = (category.name || '').toLowerCase();

    if (name.includes('cat snacks')) return 'assets/images/categories/cat-snacks.png';
    if (name.includes('dog snacks')) return 'assets/images/categories/dog-snacks.png';
    if (name.includes('dog')) return 'assets/images/categories/dog-category.png';
    if (name.includes('cat')) return 'assets/images/categories/cat-category.png';
    if (name.includes('access') || name.includes('toy')) return 'assets/images/categories/toys-category.png';
    if (name.includes('vitamin')) return 'assets/images/categories/vitamins-category.png';
    if (name.includes('treat')) return 'assets/images/categories/pet-care.png';
    if (name.includes('bird')) return 'assets/images/categories/bird-category.png';
    if (name.includes('hamster') || name.includes('small')) return 'assets/images/categories/hamster-category.png';

    return 'assets/images/categories/pinky.png';
  }

  onCategoryClick(cat: CategoryDto): void {
    this.categorySelected.emit(cat);

    if (!cat.slug) {
      console.warn('Category has no slug:', cat);
      return;
    }

    this.router.navigate(['/shop', 'category', cat.slug]);
  }
}
