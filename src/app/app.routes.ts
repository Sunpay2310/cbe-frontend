import { Routes } from '@angular/router';
import { HomeComponent } from './views/home/home.component';
import { EditComponent } from './views/edit/edit.component';
import { CreateComponent } from './views/create/create.component';

export const routes: Routes = [
    {path: "home", component: HomeComponent},
    {path: "home/create", component: CreateComponent},
    {path: "home/edit/:id", component: EditComponent}
];
