import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SharedDataService } from '../../services/shared-data.service';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-forms',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css'
})
export class FormsComponent {
  profileForm: any;

  constructor(private sharedDataService: SharedDataService) {}

  ngOnInit() {
    this.sharedDataService.formData$.subscribe(data => {
      this.profileForm = data;
    });
  }
}
