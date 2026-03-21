import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IPicture } from '../../interface/picture';

@Component({
  selector: 'app-picture',
  imports: [],
  templateUrl: './picture.html',
  styleUrl: './picture.css',
})
export class Picture {
  @Input() picture!: IPicture;
  @Output() selectAuthor = new EventEmitter<{
    author: string;
    id: number
  }>();

  onSelect(){
    this.selectAuthor.emit({
      author: this.picture.author,
      id: Number(this.picture.id)
    });
  }
}
