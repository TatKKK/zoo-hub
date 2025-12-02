import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoryDto } from '../dto/category/catregory.dto';
import { CategoryTreeDto } from '../dto/category/category-tree.dto';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class CategoriesApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  getAll(): Observable<CategoryDto[]> {
    return this.http.get<CategoryDto[]>(`${this.baseUrl}/Categories`);
  }

  getTree(): Observable<CategoryTreeDto[]> {
    return this.http.get<CategoryTreeDto[]>(`${this.baseUrl}/Categories/tree`);
  }

  getById(id: string): Observable<CategoryDto> {
    return this.http.get<CategoryDto>(`${this.baseUrl}/Categories/${id}`);
  }
  
}
