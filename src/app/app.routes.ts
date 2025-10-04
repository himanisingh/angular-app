import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TemplateDrivenFormsComponent } from './components/forms/template-driven-forms/template-driven-forms.component';
import { ReactiveFormsComponent } from './components/forms/reactive-forms/reactive-forms.component';
import { FormsComponent } from './components/forms/forms.component';

export const routes: Routes = [
{
    path: '',
    component: HomeComponent,
  },
  {
    path: 'user',
    loadComponent: () => import('./components/user/user.component').then(m => m.UserComponent)
  },
    {
    path: 'forms',
     component: FormsComponent,
     children: [
      {
        path: '',
        redirectTo: 'template',
        pathMatch: 'full'
      },
      {
        path: 'template',
        component: TemplateDrivenFormsComponent
      },
      {
        path: 'reactive',
        component: ReactiveFormsComponent
      },
    ]
  }
];
