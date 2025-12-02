import { Routes } from '@angular/router'
import { HomePage } from './features/catalog/pages/home/home.page'
import { ShopPage } from './features/catalog/pages/shop/shop.page'
import { ProductDetailsPage } from './features/catalog/pages/product-details/product-details.page'
import { BrandsPage } from './features/catalog/pages/brands/brands.page'
import { GetDiscountsPage } from './features/catalog/pages/get-discounts/get-discounts.page'

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'shop', component: ShopPage },
  { path: 'shop/category/:categorySlug', component: ShopPage },
  { path: 'shop/brand/:brandId', component: ShopPage },
  { path: 'product/:id', component: ProductDetailsPage },
  { path: 'brands', component: BrandsPage },
  {path:'discounts', component:GetDiscountsPage}
]
