import { Injectable, inject } from '@angular/core'
import { HttpClient} from '@angular/common/http'
import { environment } from '../../../environments/environment'
import { Observable } from 'rxjs'
import { ProductListItemDto } from '../dto/product/product-list-item.dto'
import { ProductDetailsDto } from '../dto/product/product-details.dto'

@Injectable({
  providedIn: 'root'
})
export class ProductsApiService {
  private http = inject(HttpClient)
  private readonly baseUrl = environment.apiBaseUrl

  private placeholder = 'assets/images/placeholders/product-placeholder.png'

  private readonly apiRoot = 'https://localhost:7008'

  getDiscounted (): Observable<ProductListItemDto[]> {
    return this.http.get<ProductListItemDto[]>(`${this.baseUrl}/Products/discounted`)
  }

  getAll (): Observable<ProductListItemDto[]> {
    return this.http.get<ProductListItemDto[]>(`${this.baseUrl}/Products`)
  }

  getByCategory (slug: string): Observable<ProductListItemDto[]> {
    return this.http.get<ProductListItemDto[]>(`${this.baseUrl}/Products/by-slug/${slug}`)
  }
  getByBrand (brandId: string): Observable<ProductListItemDto[]> {
    return this.http.get<ProductListItemDto[]>(`${this.baseUrl}/Products/by-brand/${brandId}`)
  }

  getById (id: string): Observable<ProductDetailsDto> {
    return this.http.get<ProductDetailsDto>(`${this.baseUrl}/Products/${id}`)
  }

  getBySlug (slug: string): Observable<ProductDetailsDto> {
    return this.http.get<ProductDetailsDto>(`${this.baseUrl}/by-slug/${slug}`)
  }

  normalizeImage (url: string | null | undefined, folder: 'brands' | 'products'): string {
    if (!url || url.trim().length === 0) {
      return this.placeholder
    }

    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url
    }

    let clean = url.replace(/^\/+/, '')

    if (clean.startsWith(`images/${folder}/`)) {
      return `${this.apiRoot}/${clean}`
    }

    return `${this.apiRoot}/images/${folder}/${clean}`
  }
}
