import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';
import { Iuser } from '../../models/user';

@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.scss']
})
export class UsersDashboardComponent implements OnInit {
userArr !: Iuser[]
  constructor(
    private _userService : UserService
  ) { }

  ngOnInit(): void {
    this.fetchAllUsers()
  }

  trackById(index : number, user : Iuser){
    return user.userId
  }

  fetchAllUsers(){
    this._userService.fetchAllUsers()
      .subscribe({
        next : data =>{
          console.log(data)
          this.userArr = data
        },
        error : err=>{
          console.log(err);  
        }
      })
  }

}
