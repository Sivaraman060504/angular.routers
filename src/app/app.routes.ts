import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [
    {path:'' , redirectTo:"/home" , pathMatch:'full'},
    {path:'home' , component:Home},
    {path:'contact/:id',component:Contact},
    {path:'about/:id',component:About}
];
