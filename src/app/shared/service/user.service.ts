import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";
import { environment } from "src/environments/environment";
import { Iuser } from "../models/user";
import { map, Observable } from "rxjs";

@Injectable({
    providedIn : 'root'
})

export class UserService implements OnInit{

    BASE_URL : string = environment.BASE_URL
    USERS_URL : string = `${this.BASE_URL}/users.json`

    constructor(
        private _http : HttpClient
    ){}
    ngOnInit(): void {
        
    }

    fetchAllUsers() : Observable<Iuser[]>{
      return  this._http.get<Iuser[]>(this.USERS_URL)
                                                    .pipe(
                                                        map(obj =>{
                                                            let usersArr = []
                                                            for(const key in obj){
                                                                usersArr.push({...obj[key], userId : key})
                                                            }
                                                            return usersArr
                                                        })
                                                    )
    }

    fetchUserById(id : string) : Observable<Iuser>{
        let USER_URL = `${this.BASE_URL}/users/${id}.json`
        return this._http.get<Iuser>(USER_URL)
    }

    addUser(user : Iuser) : Observable<any>{
        return this._http.post<Iuser>(this.USERS_URL, user)
    }

    removeUser(id : string){
        let REMOVE_URL = `${this.BASE_URL}/users/${id}.json`
        return this._http.delete<string>(REMOVE_URL)
    }

    updateUser(user : Iuser){
        let update_URL = `${this.BASE_URL}/users/${user.userId}.json`
        return this._http.patch<Iuser>(update_URL, user)
    }

}