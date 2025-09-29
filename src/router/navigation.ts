import {
  Activity,
  Building2,
  Calendar,
  Code,
  FileText,
  LayoutDashboard,
  Package,
  Paintbrush,
  Settings,
  Shield,
  User,
  UserCheck,
  Users,
} from 'lucide-vue-next';
import type { MainNavigationItem } from '@/types/ui';

// Main navigation items
export const mainNavigationItems: MainNavigationItem[] = [
  {
    name: 'Start',
    path: '/home',
    icon: LayoutDashboard,
    permissions: ['H', 'A', 'SA'],
  },
  {
    name: 'Projects',
    path: '/activities',
    icon: Activity,
    permissions: ['H', 'A', 'SA'],
    dropdown: [
      {
        name: 'Project Management',
        icon: Activity,
        children: [
          {
            name: 'Dashboard',
            path: '/activities/dashboard',
            icon: LayoutDashboard,
            permissions: ['H', 'A', 'SA'],
          },
          {
            name: 'All Projects',
            path: '/activities',
            icon: Activity,
            permissions: ['H', 'A', 'SA'],
          },
        ],
      },
    ],
  },
  {
    name: 'Customers',
    path: '/customers',
    icon: Building2,
    permissions: ['H', 'A', 'SA'],
  },
  {
    name: 'Quotes',
    path: '/quotes',
    icon: FileText,
    permissions: ['H', 'A', 'SA'],
  },
];

// Bottom navigation items
export const bottomNavigationItems: MainNavigationItem[] = [
  {
    name: 'Development',
    path: '/page-builder',
    icon: Code,
    permissions: ['H', 'A', 'SA'],
    dropdown: [
      {
        name: 'Themes & UI',
        icon: Package,
        children: [
          {
            name: 'Page Builder',
            path: '/page-builder',
            icon: Paintbrush,
            permissions: ['H', 'A', 'SA'],
          },
          {
            name: 'Page Management',
            path: '/page-management',
            icon: Package,
            permissions: ['H', 'A', 'SA'],
          },
        ],
      },
    ],
  },
  {
    name: 'Inställningar',
    path: '/settings',
    icon: Settings,
    permissions: ['H', 'A', 'SA'],
    dropdown: [
      {
        name: 'Användare',
        icon: Users,
        children: [
          {
            name: 'Mitt konto',
            path: '/settings/my-account',
            icon: User,
            permissions: ['H', 'A', 'SA'],
          },
          {
            name: 'Inloggningskonton',
            path: '/settings/login-accounts',
            icon: UserCheck,
            permissions: ['A', 'SA'],
          },
          {
            name: 'Behörighetsgrupper',
            path: '/settings/permission-groups',
            icon: Shield,
            permissions: ['A', 'SA'],
          },
          {
            name: 'Företagsinställningar',
            path: '/settings/company-settings',
            icon: Shield,
            permissions: ['A', 'SA'],
          },
        ],
      },
    ],
  },
];

// Legacy export for compatibility
export const navigationItems = [...mainNavigationItems, ...bottomNavigationItems];
