import { Component } from '@angular/core';
import { TestComponent } from '../test/test.component';

@Component({
  selector: 'app-home',
  imports: [TestComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  parentStrs = ['himani', 'hi', 'hello'];
  homeData = "I am data of home component";

  filterStrs() {
    this.parentStrs = this.parentStrs.filter((item) =>
      item.toLowerCase().startsWith('hi')
    );
  }

  newStrs(event: any) {
    this.parentStrs = event;
    console.log(event)
  }

  updateData() {
    this.parentStrs.push('Veda');
  }
}
