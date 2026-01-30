import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import FaqView from "@/views/FaqView.vue";
import PlansView from "@/views/PlansView.vue";

const routes = [  
  { path: "/home", component: HomeView },
  { path: "/faq", component: FaqView },
  { path: "/plans", component: PlansView }
];

const router = createRouter({ 
  history: createWebHistory(),
  routes
});

export default router;
