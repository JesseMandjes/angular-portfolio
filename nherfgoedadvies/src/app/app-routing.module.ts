import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProjectenComponent } from './pages/projecten/projecten.component';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { ErfgoedComponent } from './pages/erfgoed/erfgoed.component';
import { MenupageComponent } from './pages/menupage/menupage.component';
import { veelgesteldevragenComponent } from './pages/veelgesteldevragen/veelgesteldevragen.component';
import { bronnenComponent } from './pages/bronnen/bronnen.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'erfgoed', component: ErfgoedComponent },
  { path: 'menu/:id', component: MenupageComponent },
  { path: 'projecten', component: ProjectenComponent },
  { path: 'bronnen', component: bronnenComponent },
  { path: 'veel-gestelde-vragen', component: veelgesteldevragenComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' } // Catch-all route for invalid paths
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', useHash: false })],
  exports: [RouterModule],
})
export class AppRoutingModule {}