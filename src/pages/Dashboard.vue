<script setup lang="ts">
import { type Component } from 'vue';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
// Dashboard card components
import MetricCard from '@/components/features/dashboard/MetricCard.vue';
import VisitorChart from '@/components/features/dashboard/VisitorChart.vue';
import TabView from '@/components/features/dashboard/TabView.vue';
import DataTableCard from '@/components/features/dashboard/DataTableCard.vue';
import BarChartCard from '@/components/features/dashboard/BarChartCard.vue';
import LineChartCard from '@/components/features/dashboard/LineChartCard.vue';
import DonutChartCard from '@/components/features/dashboard/DonutChartCard.vue';
// New dashboard widgets
import WeatherTimeWidget from '@/components/features/dashboard/WeatherTimeWidget.vue';
import NewsRSSWidget from '@/components/features/dashboard/NewsRSSWidget.vue';
import HeatMapWidget from '@/components/features/dashboard/HeatMapWidget.vue';
import GaugeChartWidget from '@/components/features/dashboard/GaugeChartWidget.vue';
import MilestoneTimelineWidget from '@/components/features/dashboard/MilestoneTimelineWidget.vue';
import LeaderboardWidget from '@/components/features/dashboard/LeaderboardWidget.vue';
import BookmarkManagerWidget from '@/components/features/dashboard/BookmarkManagerWidget.vue';
import { Activity, DollarSign, Plus, Settings, TrendingUp, Users } from 'lucide-vue-next';
import type { ActionButton, TableColumn, UIBreadcrumbItem } from '@/types/ui';

// Breadcrumbs
const breadcrumbs: UIBreadcrumbItem[] = [{ label: 'Home', to: '/home', isCurrentPage: true }];

// Interface for table row data types
interface OutlineRowData {
  id: number;
  header: string;
  sectionType: string;
  status: string;
  target: string;
  limit: string;
  reviewer: string;
}

interface PastPerformanceRowData {
  id: number;
  title: string;
  status: string;
  value: string;
  description: string;
  date: string;
  trend: string;
}

interface KeyPersonnelRowData {
  id: number;
  name: string;
  role: string;
  department: string;
  experience: string;
  projects: number;
  status: string;
  email: string;
}

interface FocusDocumentsRowData {
  id: number;
  title: string;
  type: string;
  status: string;
  lastModified: string;
  size: string;
  author: string;
}

// Breadcrumbs (removed duplicate)
// Duplicate breadcrumbs declaration removed - using the one at line 25

// Mock data for metrics
const metrics: Array<{
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  description: string;
  detail: string;
  icon: Component;
}> = [
  {
    title: 'Total Revenue',
    value: '$1,250.00',
    change: '+12.5%',
    changeType: 'positive',
    description: 'Trending up this month',
    detail: 'Visitors for the last 6 months',
    icon: DollarSign,
  },
  {
    title: 'New Customers',
    value: '1,234',
    change: '-20%',
    changeType: 'negative',
    description: 'Down 20% this period',
    detail: 'Acquisition needs attention',
    icon: Users,
  },
  {
    title: 'Active Accounts',
    value: '45,678',
    change: '+12.5%',
    changeType: 'positive',
    description: 'Strong user retention',
    detail: 'Engagement exceed targets',
    icon: Activity,
  },
  {
    title: 'Growth Rate',
    value: '4.5%',
    change: '+4.5%',
    changeType: 'positive',
    description: 'Steady performance increase',
    detail: 'Meets growth projections',
    icon: TrendingUp,
  },
];

// Mock data for additional charts
const barChartData = [
  { month: 'Jan', sales: 45, revenue: 89 },
  { month: 'Feb', sales: 52, revenue: 96 },
  { month: 'Mar', sales: 48, revenue: 88 },
  { month: 'Apr', sales: 61, revenue: 105 },
  { month: 'May', sales: 55, revenue: 98 },
  { month: 'Jun', sales: 67, revenue: 112 },
];

const lineChartData = [
  { week: 'Week 1', performance: 85, target: 80 },
  { week: 'Week 2', performance: 78, target: 82 },
  { week: 'Week 3', performance: 92, target: 85 },
  { week: 'Week 4', performance: 88, target: 87 },
  { week: 'Week 5', performance: 95, target: 90 },
  { week: 'Week 6', performance: 91, target: 92 },
];

const donutChartData = [
  { device: 'Desktop', visitors: 45 },
  { device: 'Mobile', visitors: 35 },
  { device: 'Tablet', visitors: 20 },
];

// Mock data for data table
const tableData = [
  {
    id: 1,
    header: 'Cover page',
    sectionType: 'Cover page',
    status: 'In Process',
    target: '18',
    limit: '5',
    reviewer: 'Eddie Lake',
  },
  {
    id: 2,
    header: 'Table of contents',
    sectionType: 'Table of contents',
    status: 'Done',
    target: '29',
    limit: '24',
    reviewer: 'Eddie Lake',
  },
  {
    id: 3,
    header: 'Executive summary',
    sectionType: 'Narrative',
    status: 'Done',
    target: '10',
    limit: '13',
    reviewer: 'Eddie Lake',
  },
  {
    id: 4,
    header: 'Technical approach',
    sectionType: 'Narrative',
    status: 'Done',
    target: '27',
    limit: '23',
    reviewer: 'Jamik Tashpulatov',
  },
  {
    id: 5,
    header: 'Design',
    sectionType: 'Narrative',
    status: 'In Process',
    target: '2',
    limit: '16',
    reviewer: 'Jamik Tashpulatov',
  },
];

// Table columns for different tabs
const outlineColumns: TableColumn<OutlineRowData>[] = [
  {
    key: 'header',
    label: 'Header',
    sortable: true,
    width: '25%',
  },
  {
    key: 'sectionType',
    label: 'Section Type',
    sortable: true,
    width: '20%',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge',
    width: '15%',
    badgeVariant: (value: unknown) => {
      switch (value as string) {
        case 'Done':
          return 'default';
        case 'In Process':
          return 'secondary';
        default:
          return 'outline';
      }
    },
  },
  {
    key: 'target',
    label: 'Target',
    sortable: true,
    width: '10%',
  },
  {
    key: 'limit',
    label: 'Limit',
    sortable: true,
    width: '10%',
  },
  {
    key: 'reviewer',
    label: 'Reviewer',
    sortable: true,
    width: '15%',
  },
  {
    key: 'actions',
    label: '',
    sortable: false,
    type: 'actions',
    align: 'right',
    width: '5%',
  },
];

const pastPerformanceColumns: TableColumn<PastPerformanceRowData>[] = [
  {
    key: 'title',
    label: 'Period',
    sortable: true,
    width: '30%',
  },
  {
    key: 'value',
    label: 'Performance',
    sortable: true,
    width: '15%',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge',
    width: '15%',
    badgeVariant: (value: unknown) => {
      switch (value as string) {
        case 'Completed':
          return 'default';
        case 'Under Review':
          return 'secondary';
        default:
          return 'outline';
      }
    },
  },
  {
    key: 'date',
    label: 'Date',
    sortable: true,
    width: '15%',
  },
  {
    key: 'description',
    label: 'Notes',
    sortable: false,
    width: '20%',
  },
  {
    key: 'actions',
    label: '',
    sortable: false,
    type: 'actions',
    align: 'right',
    width: '5%',
  },
];

const keyPersonnelColumns: TableColumn<KeyPersonnelRowData>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    width: '20%',
  },
  {
    key: 'role',
    label: 'Role',
    sortable: true,
    width: '20%',
  },
  {
    key: 'department',
    label: 'Department',
    sortable: true,
    width: '15%',
  },
  {
    key: 'experience',
    label: 'Experience',
    sortable: true,
    width: '12%',
  },
  {
    key: 'projects',
    label: 'Projects',
    sortable: true,
    width: '10%',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge',
    width: '10%',
    badgeVariant: () => 'default',
  },
  {
    key: 'email',
    label: 'Contact',
    sortable: false,
    width: '8%',
  },
  {
    key: 'actions',
    label: '',
    sortable: false,
    type: 'actions',
    align: 'right',
    width: '5%',
  },
];

const focusDocumentsColumns: TableColumn<FocusDocumentsRowData>[] = [
  {
    key: 'title',
    label: 'Document',
    sortable: true,
    width: '25%',
  },
  {
    key: 'type',
    label: 'Type',
    sortable: true,
    width: '15%',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge',
    width: '12%',
    badgeVariant: (value: unknown) => {
      switch (value as string) {
        case 'Final':
          return 'default';
        case 'Draft':
          return 'secondary';
        case 'Under Review':
          return 'outline';
        default:
          return 'outline';
      }
    },
  },
  {
    key: 'lastModified',
    label: 'Last Modified',
    sortable: true,
    width: '15%',
  },
  {
    key: 'size',
    label: 'Size',
    sortable: true,
    width: '10%',
  },
  {
    key: 'author',
    label: 'Author',
    sortable: true,
    width: '15%',
  },
  {
    key: 'actions',
    label: '',
    sortable: false,
    type: 'actions',
    align: 'right',
    width: '8%',
  },
];

// Row actions
const rowActions: ActionButton[] = [
  {
    label: 'Edit',
    icon: Settings,
    onClick: () => console.log('Edit action clicked'),
    variant: 'ghost' as const,
  },
];

// Tab data
const tabCounts = {
  outline: 0,
  pastPerformance: 3,
  keyPersonnel: 2,
  focusDocuments: 4,
};

// Mock data for Past Performance
const pastPerformanceData = [
  {
    id: 1,
    title: 'Q4 2023 Results',
    status: 'Completed',
    value: '95%',
    description: 'Exceeded targets by 15%',
    date: '2024-01-15',
    trend: 'positive',
  },
  {
    id: 2,
    title: 'Q3 2023 Results',
    status: 'Completed',
    value: '87%',
    description: 'Met expectations',
    date: '2023-10-15',
    trend: 'neutral',
  },
  {
    id: 3,
    title: 'Q2 2023 Results',
    status: 'Under Review',
    value: '76%',
    description: 'Below target, action needed',
    date: '2023-07-15',
    trend: 'negative',
  },
];

// Mock data for Key Personnel
const keyPersonnelData = [
  {
    id: 1,
    name: 'Eddie Lake',
    role: 'Technical Lead',
    department: 'Engineering',
    experience: '8 years',
    projects: 12,
    status: 'Active',
    email: 'eddie.lake@company.com',
  },
  {
    id: 2,
    name: 'Jamik Tashpulatov',
    role: 'Senior Developer',
    department: 'Engineering',
    experience: '5 years',
    projects: 8,
    status: 'Active',
    email: 'jamik.tashpulatov@company.com',
  },
];

// Mock data for Focus Documents
const focusDocumentsData = [
  {
    id: 1,
    title: 'Project Charter',
    type: 'Charter',
    status: 'Final',
    lastModified: '2024-01-10',
    size: '2.3 MB',
    author: 'Eddie Lake',
  },
  {
    id: 2,
    title: 'Technical Specification',
    type: 'Specification',
    status: 'Draft',
    lastModified: '2024-01-08',
    size: '1.8 MB',
    author: 'Jamik Tashpulatov',
  },
  {
    id: 3,
    title: 'Risk Assessment',
    type: 'Assessment',
    status: 'Under Review',
    lastModified: '2024-01-05',
    size: '856 KB',
    author: 'Eddie Lake',
  },
  {
    id: 4,
    title: 'Implementation Plan',
    type: 'Plan',
    status: 'In Progress',
    lastModified: '2024-01-12',
    size: '3.1 MB',
    author: 'Jamik Tashpulatov',
  },
];

// Prepared data for new components
const tabsData = [
  { value: 'outline', label: 'Outline', count: tabCounts.outline },
  { value: 'pastPerformance', label: 'Past Performance', count: tabCounts.pastPerformance },
  { value: 'keyPersonnel', label: 'Key Personnel', count: tabCounts.keyPersonnel },
  { value: 'focusDocuments', label: 'Focus Documents', count: tabCounts.focusDocuments },
];

const dataTableTabs = [
  {
    value: 'outline',
    label: 'Outline',
    count: tabCounts.outline,
    data: tableData as Record<string, unknown>[],
    columns: outlineColumns as unknown as TableColumn<Record<string, unknown>>[],
  },
  {
    value: 'pastPerformance',
    label: 'Past Performance',
    count: tabCounts.pastPerformance,
    data: pastPerformanceData as Record<string, unknown>[],
    columns: pastPerformanceColumns as unknown as TableColumn<Record<string, unknown>>[],
  },
  {
    value: 'keyPersonnel',
    label: 'Key Personnel',
    count: tabCounts.keyPersonnel,
    data: keyPersonnelData as Record<string, unknown>[],
    columns: keyPersonnelColumns as unknown as TableColumn<Record<string, unknown>>[],
  },
  {
    value: 'focusDocuments',
    label: 'Focus Documents',
    count: tabCounts.focusDocuments,
    data: focusDocumentsData as Record<string, unknown>[],
    columns: focusDocumentsColumns as unknown as TableColumn<Record<string, unknown>>[],
  },
];
</script>

<template>
  <div class="w-full">
    <StandardHeader title="Dashboard" :breadcrumbs="breadcrumbs" description="" :show-stats="false">
      <template #actions>
        <Button class="h-8">
          <Plus class="mr-2 h-4 w-4" />
          Quick Create
        </Button>
      </template>
    </StandardHeader>

    <!-- Dashboard Content -->
    <div class="p-6 space-y-6">
      <!-- Metrics Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard v-for="metric in metrics" :key="metric.title" v-bind="metric" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Chart Card -->
        <VisitorChart />

        <!-- Tab View -->
        <TabView :tabs="tabsData" />
      </div>

      <!-- Full Width Data Table -->
      <DataTableCard :tabs="dataTableTabs" :row-actions="rowActions" show-row-selection />

      <!-- Additional Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <!-- Bar Chart -->
        <BarChartCard
          title="Monthly Sales & Revenue"
          description="Comparison of sales volume and revenue"
          :data="barChartData"
          :categories="['sales', 'revenue']"
          :legend-items="[
            { color: 'bg-chart-3', label: 'Sales' },
            { color: 'bg-chart-4', label: 'Revenue' },
          ]"
        />

        <!-- Line Chart -->
        <LineChartCard
          title="Performance vs Target"
          description="Weekly performance tracking"
          :data="lineChartData"
          :categories="['performance', 'target']"
          :legend-items="[
            { color: 'bg-chart-1', label: 'Performance' },
            { color: 'bg-chart-5', label: 'Target' },
          ]"
        />

        <!-- Donut Chart -->
        <DonutChartCard
          title="Device Distribution"
          description="Traffic by device type"
          :data="donutChartData"
          index="device"
          category="visitors"
          :legend-items="[
            { color: 'bg-chart-1', label: 'Desktop', percentage: '45%' },
            { color: 'bg-chart-2', label: 'Mobile', percentage: '35%' },
            { color: 'bg-chart-3', label: 'Tablet', percentage: '20%' },
          ]"
        />
      </div>

      <!-- Row 5: New Widgets Section 1 -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <!-- Weather/Time Widget -->
        <WeatherTimeWidget />

        <!-- News RSS Widget -->
        <NewsRSSWidget />

        <!-- Heat Map Widget -->
        <HeatMapWidget title="User Activity Heat Map" type="activity" />
      </div>

      <!-- Row 6: New Widgets Section 2 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <!-- Gauge Charts Widget -->
        <GaugeChartWidget title="System Performance" layout="grid" />

        <!-- Milestone Timeline Widget -->
        <MilestoneTimelineWidget title="Project Milestones" show-progress :max-items="5" />
      </div>

      <!-- Row 7: New Widgets Section 3 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <!-- Leaderboard Widget -->
        <LeaderboardWidget
          title="Top Contributors"
          type="performance"
          :max-items="6"
          show-progress
          show-trends
        />

        <!-- Bookmark Manager Widget -->
        <BookmarkManagerWidget title="Quick Links" :max-items="6" show-search show-categories />
      </div>
    </div>
  </div>
</template>
