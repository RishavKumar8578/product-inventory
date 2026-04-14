import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md h-full">
      <div class="p-4 border-b border-gray-200">
        <h2 class="text-xl font-bold text-gray-800">Products</h2>
        <p class="text-sm text-gray-600 mt-1">{{ displayedProducts.length }} of {{ allProducts.length }} products</p>
      </div>

      <div class="p-4 space-y-2 max-h-96 overflow-y-auto">
        <div
          *ngFor="let product of displayedProducts"
          (click)="onProductSelect(product)"
          class="p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <h3 class="font-medium text-gray-800 truncate">{{ product.name }}</h3>
          <p class="text-sm text-gray-600">{{ product.category }}</p>
          <div class="flex justify-between items-center mt-2">
            <span class="text-lg font-bold text-green-600">₹{{ product.price.toFixed(2) }}</span>
            <span class="text-sm text-gray-500">Stock: {{ product.stock }}</span>
          </div>
        </div>
      </div>

      <div class="p-4 border-t border-gray-200 space-y-2">
        <button
          *ngIf="hasMoreProducts"
          (click)="loadMore()"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          More Products
        </button>

        <button
          (click)="onShowAll()"
          class="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          Show All Products
        </button>
      </div>
    </div>
  `
})
export class ProductListComponent implements OnChanges {
  @Input() allProducts: Product[] = [];
  @Output() productSelected = new EventEmitter<Product>();
  @Output() showAllProducts = new EventEmitter<void>();

  displayedProducts: Product[] = [];
  private itemsPerPage = 10;
  private currentPage = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['allProducts']) {
      this.resetPagination();
    }
  }

  private updateDisplayedProducts() {
    const startIndex = 0;
    const endIndex = (this.currentPage + 1) * this.itemsPerPage;
    this.displayedProducts = this.allProducts.slice(startIndex, endIndex);
  }

  loadMore() {
    this.currentPage++;
    this.updateDisplayedProducts();
  }

  get hasMoreProducts(): boolean {
    return this.displayedProducts.length < this.allProducts.length;
  }

  onProductSelect(product: Product) {
    this.productSelected.emit(product);
  }

  onShowAll() {
    this.showAllProducts.emit();
  }

  resetPagination() {
    this.currentPage = 0;
    this.updateDisplayedProducts();
  }
}