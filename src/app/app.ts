import { Component, OnInit } from '@angular/core';
import { ProductService } from './services/product.service';
import { Product } from './models/product.model';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ProductTableComponent } from './components/product-table/product-table.component';
import { CommonModule } from '@angular/common';

type ViewMode = 'form' | 'details' | 'table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ProductListComponent,
    ProductFormComponent,
    ProductDetailsComponent,
    ProductTableComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-100">
      <header class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center py-4">
            <h1 class="text-2xl font-bold text-gray-900">Product Inventory</h1>
            <div class="text-sm text-gray-600">
              Total Products: {{ products.length }}
            </div>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Product List (Aside) -->
          <div class="lg:col-span-1">
            <app-product-list
              [allProducts]="products"
              (productSelected)="onProductSelected($event)"
              (showAllProducts)="onShowAllProducts()"
            ></app-product-list>
          </div>

          <!-- Main Content Area -->
          <div class="lg:col-span-2">
            <!-- Product Form -->
            <app-product-form
              *ngIf="currentView === 'form'"
              [productToEdit]="productToEdit"
              (productAdded)="onProductAdded($event)"
              (productUpdated)="onProductUpdated($event)"
            ></app-product-form>

            <!-- Product Details -->
            <app-product-details
              *ngIf="currentView === 'details'"
              [product]="selectedProduct"
              (close)="onCloseDetails()"
              (update)="onUpdateProduct($event)"
              (delete)="onDeleteProduct($event)"
            ></app-product-details>

            <!-- Product Table -->
            <app-product-table
              *ngIf="currentView === 'table'"
              [products]="products"
              (close)="onCloseTable()"
            ></app-product-table>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }
  `]
})
export class App implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  productToEdit: Product | null = null;
  currentView: ViewMode = 'form';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        // For demo purposes, you might want to show a toast or alert
      }
    });
  }

  onProductAdded(product: Product) {
    this.productService.addProduct(product).subscribe({
      next: (newProduct) => {
        this.products.push(newProduct);
        this.currentView = 'form';
      },
      error: (error) => {
        console.error('Error adding product:', error);
        // Handle error (show toast, etc.)
      }
    });
  }

  onProductSelected(product: Product) {
    this.selectedProduct = product;
    this.currentView = 'details';
  }

  onShowAllProducts() {
    this.currentView = 'table';
  }

  onCloseDetails() {
    this.selectedProduct = null;
    this.productToEdit = null;
    this.currentView = 'form';
  }

  onCloseTable() {
    this.productToEdit = null;
    this.currentView = 'form';
  }

  onUpdateProduct(product: Product) {
    this.productToEdit = product;
    this.currentView = 'form';
  }

  onProductUpdated(product: Product) {
    if (product.id) {
      this.productService.updateProduct(product.id, product).subscribe({
        next: () => {
          const index = this.products.findIndex(p => p.id === product.id);
          if (index !== -1) {
            this.products[index] = product;
          }
          this.productToEdit = null;
          this.currentView = 'form';
        },
        error: (error) => {
          console.error('Error updating product:', error);
        }
      });
    }
  }

  onDeleteProduct(productId: number) {
    this.productService.deleteProduct(productId).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== productId);
        this.currentView = 'form';
        this.selectedProduct = null;
      },
      error: (error) => {
        console.error('Error deleting product:', error);
      }
    });
  }
}
