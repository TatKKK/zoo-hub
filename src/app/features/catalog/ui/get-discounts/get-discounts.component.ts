import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-get-discounts',
  imports: [RouterLink],
  templateUrl: './get-discounts.component.html',
  styleUrl: './get-discounts.component.css',
})
export class GetDiscountsComponent {
  /** Main heading */
  @Input() title = 'Don’t miss your discounts';

  /** Highlighted part of heading */
  @Input() titleAccent = 'Save on favorite ZooHub brands.';

  /** Description text */
  @Input() description = `
    Special offers on food, treats, and accessories for dogs, cats,
    birds and small pets. Limited-time deals – grab them before they’re gone!
  `;

  /** CTA button text */
  @Input() ctaText = 'View discounts';



  /** Whether to show the big % badge on the right (hidden on small screens anyway) */
  @Input() showBadge = true;

}
