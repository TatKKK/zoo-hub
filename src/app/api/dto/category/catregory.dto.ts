export interface CategoryDto {
  id: string;
  name: string;
  slug: string;
  code: string;
  parentId?: string | null;
  petType: string;       // "Dog", "Cat", etc.
  displayOrder: number;
  isActive: boolean;
}
