import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-test',
  imports: [],
  standalone: true,
  templateUrl: './test.component.html',
  styleUrl: './test.component.css',
})
export class TestComponent {
  @Input() strs: string[] = [];
  @Input() testData = '';
  // @Output() newStrs = new EventEmitter();

  addStr(){
    this.strs = [...this.strs, "hihihihih"];
    // this.newStrs.emit(this.strs);
  }

}
