import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Icountry } from '../../models/country';
import { COUNTRIES_META_DATA } from '../../const/country';
import { UserService } from '../../service/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  userForm !: FormGroup
  editUserId !: string
  countryArr: Icountry[] = COUNTRIES_META_DATA
  isInEditMode : boolean =false
  constructor(
    private _userService: UserService,
    private _route: Router,
    private _routes : ActivatedRoute,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.addSkill()
    console.log(this.f);
    this.f['address'].get('current')?.valueChanges
      .subscribe(res => {
        if (this.f['address'].get('current')?.valid) {
          this.f['isAddSame'].enable({ emitEvent: false })
        } else {
          this.f['isAddSame'].disable({ emitEvent: false })
          this.f['isAddSame'].reset()
        }
      })

    this.f['isAddSame'].valueChanges
      .subscribe(res => {
        console.log(res);
        if (res) {
          let val = this.f['address'].get('current')?.getRawValue()///
          this.f['address'].get('permanent')?.patchValue(val)
          this.f['address'].get('permanent')?.disable()
        } else {
          this.f['address'].get('permanent')?.enable()
          this.f['address'].get('permanent')?.reset()
        }
      })

    this.checkAddSame()
    this.patchValue()
  }

  patchValue(){
    this.editUserId = this._routes.snapshot.paramMap.get('userId')!
      console.log(this.editUserId);
      if(this.editUserId){
        this.isInEditMode = true
      this._userService.fetchUserById(this.editUserId)
        .subscribe({
          next : data=>{
            this.userForm.patchValue(data)
          }
        })
      }
  }

  checkAddSame() {
    let currentAdd = this.f['address'].get('current')?.value
    let permanentAdd = this.f['address'].get('permanent')?.value
    if (this.f['address'].get('current')?.valid) {
      this.f['isAddSame'].enable({ emitEvent: false })
    }
    const isSame = JSON.stringify(currentAdd) === JSON.stringify(permanentAdd)
    if (isSame && this.f['address'].get('current')?.valid) {
      this.f['isAddSame'].enable({ emitEvent: false })
      this.f['isAddSame'].setValue(true, { emitEvent: false })
      this.f['address'].get('permanent')?.disable({ emitEvent: false })
    } else {
      this.f['isAddSame'].disable({ emitEvent: false })
      this.f['address'].get('permanent')?.enable({ emitEvent: false })
    }
  }

  createForm() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl('Candidate'),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl('3'),
      isActive: new FormControl('yes'),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        })
      }),
      isAddSame: new FormControl({ value: null, disabled: true }),
      skills: new FormArray([])
    })
  }


  get f() {
    return this.userForm.controls
  }

  get skillsArr() {
    return this.f['skills'] as FormArray
  }

  addSkill() {
    let skillControl = new FormControl(null, [Validators.required])
    this.skillsArr.push(skillControl)
  }

  onSubmit() {
    let newUser = this.userForm.getRawValue()
    console.log(newUser);

    this._userService.addUser(newUser)
      .subscribe({
        next: data => {
          console.log(data);
          this.userForm.reset()
          this._route.navigate(['users'])
          console.log(data);
          this._snackBar.openSnackBar(`The New User With Id ${data.name} is Creater Successfully.`)
        },
        error: err => {
          console.log(err);
        }
      })
  }

  onUpdate(){
    let UPDATED_USER = {...this.userForm.getRawValue(), userId : this.editUserId}

    this._userService.updateUser(UPDATED_USER)
      .subscribe({
        next : data=>{
          console.log(data);
          this.userForm.reset()
          this._route.navigate(['users', this.editUserId])
          this._snackBar.openSnackBar(`The User With Id ${this.editUserId} is Updated Successfully.`)
        },
        error : err=>{
          console.log(err); 
        }
      })
  }

  onRemove(i : number){
    this.skillsArr.removeAt(i)
  }

}
