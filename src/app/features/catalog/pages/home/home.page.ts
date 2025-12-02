import { Component } from '@angular/core';
import { CategoryListComponent } from '../../ui/category-list/category-list.component';
import { BannerComponent } from "../../ui/banner/banner.component";
import { NewsComponent } from "../../ui/news/news.component";
import { BrandsListComponent } from "../../ui/brands-list/brands-list.component";
import { GetQuoteFormComponent } from "../../ui/get-quote-form/get-quote-form.component";
import { GetDiscountsComponent } from "../../ui/get-discounts/get-discounts.component";

@Component({
  selector: 'app-home',
  imports: [CategoryListComponent, BannerComponent, NewsComponent, BrandsListComponent, GetQuoteFormComponent, GetDiscountsComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {

}
