import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { AndroidComponent } from './navigatorcomponent/android/android.component';
import { CompanyComponent } from './navigatorcomponent/company/company.component';
import { HelpComponent } from './navigatorcomponent/help/help.component';
import { IphoneComponent } from './navigatorcomponent/iphone/iphone.component';
import { SignupComponent } from './navigatorcomponent/signup/signup.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'login',component:LoginComponent},
  {path:'android',component:AndroidComponent},
  {path:'company',component:CompanyComponent},
  {path:'help',component:HelpComponent},
  {path:'ipone',component:IphoneComponent},
  {path:'signup',component:SignupComponent},
  {path:'**',component:PagenotfoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
