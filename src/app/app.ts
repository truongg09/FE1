import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import { Content } from "./components/content/content";
import { FormsModule } from '@angular/forms';
import { Todoitem } from './components/todoitem/todoitem';
import { IPost } from './interface/post';
import {IPicture} from './interface/picture.js'
import { Picture } from "./components/picture/picture";
import { Numberitem } from "./components/numberitem/numberitem";
interface ITodo{
  name:string;
  priority:string
}

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Content, FormsModule, Todoitem, Picture, Numberitem],
  templateUrl: './app.html',
  styleUrl: './app.css'
}) 
export class App {
  changedt = inject(ChangeDetectorRef)
  title: string = 'Xin chào WD20307 - Ahuhu'
  classname: string = "text-red"
  fontweight: string = 'font-bold'
  show: boolean = true
  color: string = "red"
  chieudai: number = 0
  chieurong: number = 0
  dientich: number = 0
  name: string = ''
  priority: string =''
  message: string = ''
  number: number = 1
  posts:IPost[]=[]
  pictures: IPicture[] = []
  selectAuthor: {name: string; id: number} | null = null
  todos:ITodo[]=[
    {
      name:"Đi học",
      priority:"Cao"
    },
    {
      name:"Đi làm",
      priority:"Trung bình"
    },
    {
      name:"Tán gái",
      priority:"Trung bình"
    }
  ]
  handleClick=()=>{
    this.classname= (this.classname="text-blue")? "text-blue":'text-red'
    this.show = !this.show
  }
  dienTich=()=>{
    this.dientich = this.chieudai*this.chieurong
  }
  onChange=()=>{
    this.show =!this.show
  }
  addCV=()=>{
    const newtodo:ITodo = {
      name:this.name,
      priority:this.priority
    }
    this.todos.push(newtodo)
    this.name=''
    this.priority=''
  }
  ChooseFn = (text:string)=>{
    this.message = text
  }
  async ngOnInit(){
    const res1 = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
    this.posts = await res1.json()

    const res = await fetch('https://picsum.photos/v2/list')
    this.pictures = await res.json()
    console.log(this.pictures);
    this.changedt.markForCheck()
  }
  handleSelect(author: string, id: number){
    this.selectAuthor = {name: author, id:id}
  }
  SetNumber =(value:number)=>{
    this.number=value
  }
}