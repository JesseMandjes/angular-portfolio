import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './sharepage/navbar/navbar.component';
import { FooterComponent } from './sharepage/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { ErfgoedComponent } from './pages/erfgoed/erfgoed.component';
import { ProjectenComponent } from './pages/projecten/projecten.component';
import { ContactComponent } from './pages/contact/contact.component';
import { MenupageComponent } from './pages/menupage/menupage.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { veelgesteldevragenComponent } from './pages/veelgesteldevragen/veelgesteldevragen.component';
import { bronnenComponent } from './pages/bronnen/bronnen.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    ErfgoedComponent,
    ProjectenComponent,
    ContactComponent,
    MenupageComponent,
    veelgesteldevragenComponent,
    bronnenComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
