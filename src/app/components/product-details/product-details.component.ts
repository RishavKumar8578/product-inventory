import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white p-6 rounded-lg shadow-md relative">
      <button
        (click)="onClose()"
        class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        aria-label="Close"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>

      <h2 class="text-2xl font-bold mb-6 text-gray-800 pr-8">Product Details</h2>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <p class="text-lg font-medium text-gray-900">{{ product?.name }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Price</label>
          <p class="text-2xl font-bold text-green-600">₹{{ product ? product.price.toFixed(2) : '0.00' }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <p class="text-lg text-gray-900">{{ product?.category }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Stock</label>
          <p class="text-lg text-gray-900">{{ product?.stock }}</p>
        </div>
      </div>

      <div class="flex space-x-4 mt-8">
        <button
          (click)="onUpdate()"
          class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Update Product
        </button>
        <button
          (click)="onDelete()"
          class="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
        >
          Delete Product
        </button>
      </div>
    </div>
  `
})
export class ProductDetailsComponent {
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() update = new EventEmitter<Product>();
  @Output() delete = new EventEmitter<number>();

  onClose() {
    this.close.emit();
  }

  onUpdate() {
    if (this.product) {
      this.update.emit(this.product);
    }
  }

  onDelete() {
    if (this.product?.id) {
      this.delete.emit(this.product.id);
    }
  }
}