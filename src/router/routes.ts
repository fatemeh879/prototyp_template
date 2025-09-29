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

// Project Management (formerly Activity Management)
const ActivityDashboard = () => import('@/pages/ActivityDashboard.vue');
const ProjectList = () => import('@/pages/ProjectList.vue');
const ProjectDetail = () => import('@/pages/ProjectDetail.vue');
const CreateProject = () => import('@/pages/CreateProject.vue');
const EditProject = () => import('@/pages/EditProject.vue');
const CreateTask = () => import('@/pages/CreateTask.vue');
const EditTask = () => import('@/pages/EditTask.vue');
const TaskDetailPage = () => import('@/pages/TaskDetailPage.vue');
const ActivityForm = () => import('@/pages/ActivityForm.vue');

// Customer & Quote Management
const CustomerList = () => import('@/pages/CustomerList.vue');
const QuoteList = () => import('@/pages/QuoteList.vue');

// Settings
const SettingsOverview = () => import('@/pages/SettingsOverview.vue');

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
    component: SettingsOverview,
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

// Project routes (formerly Activity routes)
export const activityRoutes: RouteRecordRaw[] = [
  {
    path: '/activities',
    name: 'activities',
    component: ProjectList,
  },
  {
    path: '/activities/dashboard',
    name: 'activities-dashboard',
    component: ActivityDashboard,
  },
  {
    path: '/activities/new',
    name: 'activities-new',
    component: CreateProject,
  },
  {
    path: '/activities/:projectId',
    name: 'project-detail',
    component: () => import('@/pages/ProjectTaskDetailPage.vue'),
    props: true,
  },
  {
    path: '/activities/:projectId/edit',
    name: 'project-edit',
    component: EditProject,
    props: true,
  },
  {
    path: '/activities/:projectId/tasks/new',
    name: 'task-new',
    component: CreateTask,
    props: true,
  },
  {
    path: '/activities/:projectId/tasks/:taskId/edit',
    name: 'task-edit',
    component: TaskDetailPage,
    props: true,
  },
  {
    path: '/tasks/:taskId',
    name: 'task-detail',
    component: TaskDetailPage,
    props: true,
  },
];

// Customer and Quote routes
export const customerQuoteRoutes: RouteRecordRaw[] = [
  {
    path: '/customers',
    name: 'customers',
    component: CustomerList,
  },
  {
    path: '/quotes',
    name: 'quotes',
    component: QuoteList,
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
    component: () => import('@/pages/ComplexDetailPageDemo.vue'),
  },
  {
    path: '/page-management',
    name: 'page-management',
    component: () => import('@/pages/PageManagement.vue'),
  },
  {
    path: '/auth/callback',
    name: 'visma-callback',
    component: () => import('@/pages/VismaCallback.vue'),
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
  ...customerQuoteRoutes,
  ...settingsRoutes,
  ...developmentRoutes,
];
