import { Routes } from '@angular/router';
import { PortfolioProjectListComponent } from './portfolio-project-list/portfolio-project-list.component';
import { HomeComponent } from './home/home.component';
import { FavoritesComponent } from './favorites/favorites.component';
import { ContactComponent } from './contact/contact.component';
import { ProjectComponent } from './project/project.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'portfolio', component: PortfolioProjectListComponent},
    {path: 'favorites', component: FavoritesComponent},
    {path: 'contact', component: ContactComponent},
    {path: 'projects/:id', component: ProjectComponent},

];
