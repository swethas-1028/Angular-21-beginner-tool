import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { AllCourse } from './all-course/all-course';
import { Blog } from './blog/blog';
import { Pages } from './pages/pages';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'contact', component: Contact},
    {path: 'allCourse', component: AllCourse},
    {path: 'blog', component: Blog},
    {path: 'pages', component: Pages}
];
