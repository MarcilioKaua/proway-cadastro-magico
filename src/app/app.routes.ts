import { Routes } from '@angular/router';
import { ItensMagicosComponent } from './pages/itens-magicos/itens-magicos.component';
import { PersonagensComponent } from './pages/personagens/personagens.component';

export const routes: Routes = [
    { path: '', redirectTo: 'itens-magicos', pathMatch: 'full' },
    { path: 'itens-magicos', component: ItensMagicosComponent},
    { path: 'personagens', component: PersonagensComponent}
];
