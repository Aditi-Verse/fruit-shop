import { Component } from '@angular/core';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {

  fruits: string[] = [];

  addFruit(fruit: string){
    this.fruits.push(fruit);
  }

}
