import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../service/user.service';
import { Iuser } from '../../models/user';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements OnInit {
  userId !: string
  userObj ! : Iuser
  constructor(
    private _route : ActivatedRoute,
    private _routes : Router,
    private _userService : UserService,
    private _matDialog : MatDialog,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.userId = this._route.snapshot.paramMap.get('userId')!
    console.log(this.userId);
    this.fetchUser()
  }

  fetchUser(){
    this._userService.fetchUserById(this.userId)
      .subscribe({
        next : data=>{
          console.log(data);
          this.userObj = data
        },
        error: err=>{
          console.log(err);  
      }
      })
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are You Sure You Want To Delete That User with id ${this.userId}`
    matConfig.width = '600px'
    matConfig.disableClose = true
    let matDialogRef = this._matDialog.open(GetconformComponent, matConfig)

    matDialogRef.afterClosed().subscribe(flag =>{
      if(flag){
        this._userService.removeUser(this.userId)
      .subscribe({
        next : data=>{
          console.log(data);
          this._routes.navigate(['users'])
          this._snackBar.openSnackBar(`The User With Id ${this.userId} is Deleted Successfully.`)

        },
        error : err=>{
          console.log(err); 
      }
      })
      }
    })
  }

  
}
