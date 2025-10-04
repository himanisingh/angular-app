import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ApiUser, User } from '../../models/user';
import { HighlightPipe } from '../../pipes/highlight.pipe';


@Component({
  selector: 'app-user',
  imports: [HighlightPipe],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit{

  users: User[] = [];
  apiUsers: ApiUser[] = [];
  debouncedSearch = this.debounceFn(this.searchUsers, 300);
  searchInput = '';
  private userService = inject(UserService);
  loading = false;

  // constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.fetchUsers();
    this.fetchApiUsers();
  }

  fetchUsers() {
    this.users =  this.userService.getUsers();
    this.users[0].name = 'Himani Singh'
  }

   fetchApiUsers() {
    this.loading = true;
    this.userService.getApiUsers().subscribe({
      next: (res) => {
        this.apiUsers = res.users;
      },
      error:(err) => console.error(err),
      complete:() => this.loading = false   
    });
  }

  searchUsers(event: any) {
    const value = event.target.value;
    this.searchInput = value;
  }

  debounceFn(callback: Function, delay: number) {
    let timer: any;
    const context = this;

    return function (...args: any){
      
      clearTimeout(timer);
      timer = setTimeout(() => {
      callback.apply(context, args);
    }, delay);
    }
  }
}
