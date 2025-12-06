import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { CommoncomponentComponent } from './commoncomponent/commoncomponent.component';
import { NavbarComponent } from './commoncomponent/navbar/navbar.component';
import { FooterComponent } from './commoncomponent/footer/footer.component';
import { NavigatorcomponentComponent } from './navigatorcomponent/navigatorcomponent.component';
import { IphoneComponent } from './navigatorcomponent/iphone/iphone.component';
import { AndroidComponent } from './navigatorcomponent/android/android.component';
import { HelpComponent } from './navigatorcomponent/help/help.component';
import { CompanyComponent } from './navigatorcomponent/company/company.component';
import { SignupComponent } from './navigatorcomponent/signup/signup.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    LoginComponent,
    PagenotfoundComponent,
    CommoncomponentComponent,
    NavbarComponent,
    FooterComponent,
    NavigatorcomponentComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    SignupComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
