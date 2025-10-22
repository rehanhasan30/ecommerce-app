import { Injectable } from "@angular/core";
import { Product } from "../../shared/models/product.model";
import { Observable, of } from "rxjs";

@Injectable({providedIn: 'root'})
export class ProductService {
    private products: Product[] = [
        {
            id: 1,
            name: 'Smartphone',
            description: 'Latest Android phone',
            price: 599,
            imageUrl: 'assets/images/phone.jpg',
            category: 'Electronics'
        },
        {
            id: 2, 
            name: 'Headphones', 
            description: 'Noise-cancelling', 
            price: 199, 
            imageUrl: 'assets/images/headphones.jpg', 
            category: 'Electronics'
        },
        { 
            id: 3, 
            name: 'Shoes', 
            description: 'Running shoes', 
            price: 120, 
            imageUrl: 'assets/images/shoes.jpg', 
            category: 'Fashion' 
        },
    ];

    getProducts(): Observable<Product[]> {
        return of(this.products);
    }
}