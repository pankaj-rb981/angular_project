import { Component } from '@angular/core';
import { ProductList } from '../product-list/product-list';

@Component({
  selector: 'app-body',
  imports: [
    ProductList
  ],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {}
