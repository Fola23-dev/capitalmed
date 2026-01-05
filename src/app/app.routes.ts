import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { MedicalTourismComponent } from './pages/medical-tourism/medical-tourism.component';
import { NewsComponent } from './pages/news/news.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AdminComponent } from './pages/admin/admin.component';
import { FacilitiesComponent } from './pages/facilities/facilities.component';
import { PartnershipsComponent } from './pages/partnerships/partnerships.component';
import { ResearchEducationComponent } from './pages/research-education/research-education.component';
import { HospitalComponent } from './pages/hospital/hospital.component';
import { DevelopmentComponent } from './pages/development/development.component';
import { LocationComponent } from './pages/location/location.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', redirectTo: '', pathMatch: 'full' },
    { path: 'about', component: AboutComponent },
    { path: 'services', component: ServicesComponent },
    { path: 'facilities', component: FacilitiesComponent },
    { path: 'medical-tourism', component: MedicalTourismComponent },
    { path: 'research-education', component: ResearchEducationComponent },
    { path: 'news', component: NewsComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'partnerships', component: PartnershipsComponent },
    { path: 'university-hospital', component: HospitalComponent },
    { path: 'development-phases', component: DevelopmentComponent },
    { path: 'location', component: LocationComponent },
    { path: 'admin', component: AdminComponent },
    { path: '**', redirectTo: '' }
];
