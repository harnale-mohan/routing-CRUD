import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'reactiveForm-Routing-CRUD';
  isLoading : boolean = false
  private spinnerService = inject(SpinnerService) 

  ngOnInit(): void {
    this.spinnerService.spinnerObs$
      .subscribe({
        next : data=>{
          this.isLoading = data
        },
        error : err=>{
          console.log(err);
        }
      })
  }
}
