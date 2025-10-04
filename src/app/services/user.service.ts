import { inject, Injectable } from '@angular/core';
import { people } from '../mock/people';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  // constructor(private http: HttpClient) { }

  getUsers() {
    return people;
  }

  getApiUsers(): Observable<any> {
    return this.http.get('https://dummyjson.com/users');
  }
}
