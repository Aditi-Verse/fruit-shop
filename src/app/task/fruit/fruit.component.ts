import { Component,EventEmitter,Output } from '@angular/core';

@Component({
  selector: 'app-fruit',
  templateUrl: './fruit.component.html',
  styleUrls: ['./fruit.component.css']
})
export class FruitComponent {

  fruitName = '';

  @Output() fruitAdded = new EventEmitter<string>();

  add(){
    this.fruitAdded.emit(this.fruitName);
    this.fruitName = '';
  }

}
