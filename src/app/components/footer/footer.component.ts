import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

interface FooterNavItem {
  name: string;
  link: string;
}

@Component({
  selector: 'app-footer',
  imports: [NgFor, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  list: FooterNavItem[] = [
    {name: 'Contact', link: '/404'},
    {name: 'FAQ', link: '/404'},
    {name: 'Community', link: '/404'},
    {name: 'Resources', link: '/404'},
    {name: 'License', link: '/404'},
  ]

}
