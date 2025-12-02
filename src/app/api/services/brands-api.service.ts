import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { environment } from '../../../environments/environment'
import { Observable } from 'rxjs'
import { BrandDto } from '../dto/brand/brand.dto'

@Injectable({
  providedIn: 'root'
})
export class BrandsApiService {
  private http = inject(HttpClient)
  private readonly baseUrl = environment.apiBaseUrl
  private readonly apiRoot = 'https://localhost:7008'
  private placeholder = 'assets/images/placeholders/brand-placeholder.png'

  list (): Observable<BrandDto[]> {
    return this.http.get<BrandDto[]>(`${this.baseUrl}/Brands`)
  }

  getById (id: string): Observable<BrandDto> {
    return this.http.get<BrandDto>(`${this.baseUrl}/Brands${id}`)
  }
  
  getSafeImage (url?: string | null): string {
    if (!url || url.trim().length === 0) {
      return this.placeholder
    }

    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url
    }

    let clean = url.replace(/^\/+/, '')

    if (clean.startsWith('images/brands/')) {
      return `${this.apiRoot}/${clean}`
    }
    return `${this.apiRoot}/images/brands/${clean}`
  }
}
