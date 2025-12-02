import { CategoryDto } from "./catregory.dto";

export interface CategoryTreeDto extends CategoryDto {
  children: CategoryTreeDto[];
}