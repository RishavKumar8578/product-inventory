import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h2 class="text-2xl font-bold mb-6 text-gray-800">{{ isEditMode ? 'Update Product' : 'Add Product' }}</h2>
      <form [formGroup]="productForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            id="name"
            formControlName="name"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter product name"
          >
        </div>

        <div>
          <label for="price" class="block text-sm font-medium text-gray-700 mb-1">Price</label>
          <input
            type="number"
            id="price"
            formControlName="price"
            step="0.01"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
          >
        </div>

        <div>
          <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            type="text"
            id="category"
            formControlName="category"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter category"
          >
        </div>

        <div>
          <label for="stock" class="block text-sm font-medium text-gray-700 mb-1">Stock</label>
          <input
            type="number"
            id="stock"
            formControlName="stock"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          >
        </div>

        <div class="flex space-x-4 pt-4">
          <button
            type="submit"
            [disabled]="productForm.invalid"
            class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {{ isEditMode ? 'Update Product' : 'Add Product' }}
          </button>
          <button
            type="button"
            (click)="onReset()"
            class="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  `
})
export class ProductFormComponent implements OnChanges {
  @Input() productToEdit: Product | null = null;
  @Output() productAdded = new EventEmitter<Product>();
  @Output() productUpdated = new EventEmitter<Product>();

  productForm: FormGroup;
  isEditMode = false;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      price: ['', [Validators.required, Validators.min(0)]],
      category: ['', [Validators.required, Validators.minLength(2)]],
      stock: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['productToEdit']) {
      this.updateFormForEdit();
    }
  }

  private updateFormForEdit() {
    if (this.productToEdit) {
      this.isEditMode = true;
      this.productForm.patchValue({
        name: this.productToEdit.name,
        price: this.productToEdit.price,
        category: this.productToEdit.category,
        stock: this.productToEdit.stock
      });
    } else {
      this.isEditMode = false;
      this.productForm.reset();
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      const product: Product = {
        ...this.productForm.value,
        id: this.isEditMode ? this.productToEdit?.id : undefined
      };

      if (this.isEditMode) {
        this.productUpdated.emit(product);
      } else {
        this.productAdded.emit(product);
        this.productForm.reset();
      }
    }
  }

  onReset() {
    if (this.isEditMode) {
      this.updateFormForEdit();
    } else {
      this.productForm.reset();
    }
  }
}