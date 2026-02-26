import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './shared/modules/material.module';
import { UserFormComponent } from './shared/component/user-form/user-form.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { UsersDashboardComponent } from './shared/component/users-dashboard/users-dashboard.component';
import { UserCardComponent } from './shared/component/user-card/user-card.component';
import { GetconformComponent } from './shared/component/getconform/getconform.component';
import { SpinnerService } from './shared/service/spinner.service';
import { SpinnerInterceptor } from './shared/interceptor/spinner.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    UserFormComponent,
    UsersDashboardComponent,
    UserCardComponent,
    GetconformComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MaterialModule,
    HttpClientModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : SpinnerInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
