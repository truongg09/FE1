import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { HttpClient } from '@angular/common/http';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ICategory } from '../../../../interface/category';

@Component({
  selector: 'app-categories',
  imports: [NzTableModule,NzButtonModule,NzPopconfirmModule,RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  route = inject(ActivatedRoute)
  category:ICategory[] = []
  changdt = inject(ChangeDetectorRef)
  http = inject(HttpClient)
  async ngOnInit(){
    this.http.get<ICategory[]>(`http://localhost:3000/categories`).subscribe({
      next: (data)=>{
        this.category = data
        this.changdt.markForCheck()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  message = inject(NzMessageService)
  handleDelete = (id:number)=>{
    this.http.delete(`http://localhost:3000/categories/${id}`).subscribe({
      next: ()=>{
        this.message.success("Xóa thành công!")
        this.category = this.category.filter(item=>item.id!=id)
        this.changdt.markForCheck()
      },
      error:()=>{
        this.message.error("Xóa thất bại!")
      }
    })
  }
}
