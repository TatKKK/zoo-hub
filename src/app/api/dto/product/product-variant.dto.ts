export interface ProductVariantDto {
  id: string;
  sku?: string;
  barcode?: string;
  packSizeLabel?: string;
  weightGrams?: number;
  price: number;
  oldPrice?: number | null;
  stockQuantity: number;
  flavor?: string;
  lifeStage?: string;
  breedSize?: string;
  isActive: boolean;
}