import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { Angular } from './components/projects/angular/angular';
import { Python } from './components/projects/python/python';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'projects',component:Projects},
    {path:'skills',component:Skills},
    {path:'projects/angular',component:Angular},
    {path:'projects/python',component:Python}
];
