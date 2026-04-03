import { ChangeDetectorRef, Component, inject } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { HttpClient } from '@angular/common/http';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ActivatedRoute, Router } from '@angular/router';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { IProduct } from '../../../interface/product';
import { ICategory } from '../../../interface/category';

@Component({
  selector: 'app-productedit',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule,NzSelectModule],
  templateUrl: './productedit.html',
  styleUrl: './productedit.css',
})
export class Productedit {
  productform = new FormGroup({
    name: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
    price: new FormControl(0, [Validators.required, Validators.min(1000)]),
    description: new FormControl('',Validators.required),
    category: new FormControl('', Validators.required),
  })
  route = inject(ActivatedRoute)
  router = new Router
  product: IProduct = {} as IProduct
  category:ICategory[] = []
  changedt = inject(ChangeDetectorRef)
  message = inject(NzMessageService)
  http = inject(HttpClient)
  id = this.route.snapshot.params['id']
  ngOnInit(){
    this.http.get<IProduct>(`http://localhost:3000/products/${this.id}`).subscribe({
      next: (data)=>{
        this.productform.setValue(data)
      },
      error: (err)=>{
        console.log(err);
      }
    });
    this.http.get<ICategory[]>(`http://localhost:3000/categories/${this.id}`).subscribe({
      next: (data)=>{
        this.category = data
      },
      error: (err)=>{
        console.log(err);
      }
    })
  }
  onSubmit = ()=>{
    const productdata = this.productform.value
    // console.log(productdata);
    this.http.put(`http://localhost:3000/products/${this.id}`,productdata).subscribe({
      next: (data)=>{
        console.log(data);
        // alert('Thêm thành công!')
        this.message.success('Cập nhật thành công!')
        this.router.navigate(['/admin/products'])
      },
      error:(err)=>{
        console.log(err);
        // alert('Thêm thất bại!')
        this.message.error('Cập nhật thất bại!')
      }
    })
  }
}