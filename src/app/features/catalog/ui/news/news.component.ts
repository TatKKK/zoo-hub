import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-news',
  imports: [CarouselModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css',
})
export class NewsComponent {
   stories = [
    {
      image: '../../../../../assets/images/news/story-1.jpg',
      title: 'New store opening in Tbilisi',
      description: 'We are excited to announce the grand opening of our new ZooHub store in Tbilisi. Join us for exclusive offers and events!',
    },
     {
      image: '../../../../../assets/images/news/story-2.jpg',
      title: 'ZooHub is now on Glovo and Wolt!',
      description: 'Getting your favorite pet essentials has never been easier — order directly through Glovo or Wolt and enjoy fast, convenient delivery right to your door',
    },
  ];

  responsiveOptions = [
    {
      breakpoint: '1199px',
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: '768px',
      numVisible: 1,
      numScroll: 1
    }
  ];

}
