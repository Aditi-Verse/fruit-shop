import { Component } from '@angular/core';
import { BucketService } from './service/bucket.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  oldFruits: String[] = []

  constructor(private OneFruit:BucketService){
    this.oldFruits=OneFruit.oldfruit
  }
}
