import { Component, HostListener } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MenubarModule } from 'primeng/menubar'
import { RouterModule } from '@angular/router'
import { MenuItem } from 'primeng/api'
import { Button, ButtonModule } from 'primeng/button'

@Component({
  selector: 'app-header',
  imports: [CommonModule, MenubarModule, ButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  scrolled = false
  items: MenuItem[] = []

  ngOnInit () {
    this.items = [
      { label: 'Home', routerLink: '/', routerLinkActiveOptions: { exact: true } },
      { label: 'About Us', routerLink: '/about' },
      { label: 'Our Brands', routerLink: '/brands' },
      { label: 'News', routerLink: '/news' },
      { label: 'Career', routerLink: '/career' }
    ]
  }

  @HostListener('window:scroll', [])
  onWindowScroll () {
    this.scrolled = window.scrollY > 50
  }
}
