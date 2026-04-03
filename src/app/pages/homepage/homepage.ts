import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { IProduct } from '../../interface/product';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-homepage',
  imports: [CommonModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  changedt = inject(ChangeDetectorRef)
  products: IProduct[]=[]
  http = inject(HttpClient)
  async ngOnInit(){
    this.http.get<IProduct[]>(`http://localhost:3000/products`).subscribe({
      next: (data)=>{
        this.products = data
        this.changedt.markForCheck()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}