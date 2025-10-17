import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import RecipeDetails from '../views/ReceitaDetalhesView.vue';
import NotFoundView from '../views/NotFoundView.vue';
import SobreView from '../views/SobreView.vue';
import AdicionaReceitaView from '../views/AdicionaReceitaView.vue';

const routes = [
    {   
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {   
        path: '/sobre',
        name: 'Sobre',
        component: SobreView
    },
    {
        path: '/receitas/nova',
        name: 'AdicionarReceita',
        component: AdicionaReceitaView
    },
    { 
        path: '/receitas/:id',
        name: 'RecipeDetails',
        component: RecipeDetails
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFoundView
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router