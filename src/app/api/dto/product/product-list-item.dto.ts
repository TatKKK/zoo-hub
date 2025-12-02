export interface ProductListItemDto {
  id: string
  name: string
  slug: string
  brandName: string
  categoryName: string
  petType: string
  priceFrom: number
  priceOldFrom: number | null
  hasDiscount: boolean
  thumbnailUrl: string | null
}
