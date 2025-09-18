import type { RouteRecordRaw } from 'vue-router';

// Lazy load all views
const LoginForm = () => import('@/pages/LoginForm.vue');

// User management
const UserList = () => import('@/pages/UserList.vue');
const UserDetail = () => import('@/pages/UserDetail.vue');
const PermissionGroups = () => import('@/pages/PermissionGroups.vue');
const PermissionGroupDetail = () => import('@/pages/PermissionGroupDetail.vue');
const CompanySettings = () => import('@/pages/CompanySettings.vue');

// Development
const Placeholder = () => import('@/pages/Placeholder.vue');
const PageBuilder = () => import('@/pages/PageBuilder.vue');

// Dashboard
const Dashboard = () => import('@/pages/Dashboard.vue');

// Activity Management
const ActivityDashboard = () => import('@/pages/ActivityDashboard.vue');
const ActivityList = () => import('@/pages/ActivityList.vue');
const ActivityForm = () => import('@/pages/ActivityForm.vue');

// Auth routes
export const authRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: LoginForm,
    meta: { requiresAuth: false },
  },
];

// Settings routes
export const settingsRoutes: RouteRecordRaw[] = [
  {
    path: '/settings',
    name: 'settings',
    component: UserDetail,
  },
  {
    path: '/settings/my-account',
    name: 'settings-my-account',
    component: UserDetail,
  },
  {
    path: '/settings/login-accounts',
    name: 'settings-login-accounts',
    component: UserList,
  },
  {
    path: '/settings/login-accounts/:id',
    name: 'user-detail',
    component: UserDetail,
  },
  {
    path: '/settings/permission-groups',
    name: 'settings-permission-groups',
    component: PermissionGroups,
  },
  {
    path: '/settings/permission-groups/:id',
    name: 'permission-group-detail',
    component: PermissionGroupDetail,
  },
  {
    path: '/settings/company-settings',
    name: 'settings-company-settings',
    component: CompanySettings,
  },
];

// Home/Dashboard routes
export const homeRoutes: RouteRecordRaw[] = [
  {
    path: '/home',
    name: 'home',
    component: Dashboard,
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
  },
];

// Activity routes
export const activityRoutes: RouteRecordRaw[] = [
  {
    path: '/activities',
    name: 'activities',
    component: ActivityList,
  },
  {
    path: '/activities/dashboard',
    name: 'activities-dashboard',
    component: ActivityDashboard,
  },
  {
    path: '/activities/new',
    name: 'activities-new',
    component: ActivityForm,
  },
  {
    path: '/activities/:id',
    name: 'activities-edit',
    component: ActivityForm,
  },
];

// Development routes
export const developmentRoutes: RouteRecordRaw[] = [
  {
    path: '/placeholder',
    name: 'placeholder',
    component: Placeholder,
  },
  {
    path: '/page-builder',
    name: 'page-builder',
    component: PageBuilder,
  },
];

// Utility routes
export const utilityRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'root',
    redirect: '/home',
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    redirect: '/home',
  },
];

// Combine all routes
export const allRoutes: RouteRecordRaw[] = [
  ...utilityRoutes,
  ...authRoutes,
  ...homeRoutes,
  ...activityRoutes,
  ...settingsRoutes,
  ...developmentRoutes,
];
