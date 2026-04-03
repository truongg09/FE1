import { Component, inject } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { HttpClient } from '@angular/common/http';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ActivatedRoute, Router } from '@angular/router';
import { ICategory } from '../../../../interface/category';

@Component({
  selector: 'app-categoryedit',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule],
  templateUrl: './categoryedit.html',
  styleUrl: './categoryedit.css',
})
export class Categoryedit {
  categoryform = new FormGroup({
    name: new FormControl('', Validators.required),
  })
  route = inject(ActivatedRoute)
  http = inject(HttpClient)
  message = inject(NzMessageService)
  router = new Router()
  id = this.route.snapshot.params['id']
  ngOnInit(){
    this.http.get<ICategory>(`http://localhost:3000/categories/${this.id}`).subscribe({
      next: (data)=>{
        this.categoryform.setValue(data)
      },
      error: (err)=>{
        console.log(err);
      }
    })
  }
  onSubmit = ()=>{
    const categorydata = this.categoryform.value
    // console.log(productdata);
    this.http.put(`http://localhost:3000/categories/${this.id}`,categorydata).subscribe({
      next: (data)=>{
        console.log(data);
        // alert('Thêm thành công!')
        this.message.success('Cập nhật thành công!')
        this.router.navigate(['/admin/categories'])
      },
      error:(err)=>{
        console.log(err);
        // alert('Thêm thất bại!')
        this.message.error('Cập nhật thất bại!')
      }
    })
  }
}
