import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../service/spinner.service';

@Injectable()
export class SpinnerInterceptor implements HttpInterceptor {

  constructor(
    private _spinnerService : SpinnerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._spinnerService.setSpinnerStatus(true)

    let modifiedReq = request.clone({
      setHeaders : {
        auth : 'JWT Token From LS'
      }
    })
    return next.handle(modifiedReq)
                                  .pipe(
                                    finalize(()=>{
                                      this._spinnerService.setSpinnerStatus(false)
                                    })
                                  )
  }
}
