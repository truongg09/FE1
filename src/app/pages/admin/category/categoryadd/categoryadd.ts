import { Component, inject } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { HttpClient } from '@angular/common/http';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categoryadd',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule],
  templateUrl: './categoryadd.html',
  styleUrl: './categoryadd.css',
})
export class Categoryadd {
  categoryform = new FormGroup({
    name: new FormControl('', Validators.required),
    image: new FormControl(''),
    price: new FormControl(0, [Validators.required, Validators.min(1000)]),
    description: new FormControl(''),
    
  })
  http = inject(HttpClient)
  message = inject(NzMessageService)
  route = new Router()
  onSubmit = ()=>{
    const categorydata = this.categoryform.value
    // console.log(productdata);
    this.http.post(`http://localhost:3000/categories`,categorydata).subscribe({
      next: (data)=>{
        console.log(data);
        // alert('Thêm thành công!')
        this.message.success('Thêm thành công!')
        this.route.navigate(['/admin/categories'])
      },
      error:(err)=>{
        console.log(err);
        // alert('Thêm thất bại!')
        this.message.error('Thêm thất bại!')
      }
    })
  }
}
