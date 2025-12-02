import { ProductVariantDto } from "./product-variant.dto";

export interface ProductDetailsDto {
  id: string;
  name: string;
  slug: string;

  brandId: string;
  brandName?: string;
  categoryId: string;
  categoryName?: string;
  petType: string;

  shortDescription?: string | null;
  description?: string | null;
  productCode?: string | null;

  thumbnailUrl?: string | null;
  imageUrls: string[];

  priceFrom: number;
  priceOldFrom?: number | null;
  hasDiscount: boolean;

  variants: ProductVariantDto[];
}
