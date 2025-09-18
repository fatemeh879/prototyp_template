import type { Meta, StoryObj } from '@storybook/vue3-vite';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import MetricCard from '@/components/features/dashboard/MetricCard.vue';
import BarChartCard from '@/components/features/dashboard/BarChartCard.vue';
import LineChartCard from '@/components/features/dashboard/LineChartCard.vue';
import DonutChartCard from '@/components/features/dashboard/DonutChartCard.vue';
import DataTableCard from '@/components/features/dashboard/DataTableCard.vue';
import VisitorChart from '@/components/features/dashboard/VisitorChart.vue';
import WeatherTimeWidget from '@/components/features/dashboard/WeatherTimeWidget.vue';
import NewsRSSWidget from '@/components/features/dashboard/NewsRSSWidget.vue';
import LeaderboardWidget from '@/components/features/dashboard/LeaderboardWidget.vue';
import GaugeChartWidget from '@/components/features/dashboard/GaugeChartWidget.vue';
import HeatMapWidget from '@/components/features/dashboard/HeatMapWidget.vue';
import MilestoneTimelineWidget from '@/components/features/dashboard/MilestoneTimelineWidget.vue';
import BookmarkManagerWidget from '@/components/features/dashboard/BookmarkManagerWidget.vue';

import type { Stat, UIBreadcrumbItem } from '@/types';

const meta: Meta = {
  title: 'Pages/Dashboard Variations',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Complete dashboard layouts for different enterprise sectors, each featuring StandardHeader and various dashboard components.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Common data generators
const generateTimeData = (months: number) => {
  const data = [];
  const today = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setMonth(date.getMonth() - i);
    data.push({
      month: date.toLocaleDateString('sv-SE', { month: 'short' }),
      value: Math.floor(Math.random() * 100) + 50,
      target: Math.floor(Math.random() * 80) + 60,
    });
  }
  return data;
};

const generateRevenueData = () => [
  { name: 'Jan', value: 4000, target: 3500 },
  { name: 'Feb', value: 3000, target: 3200 },
  { name: 'Mar', value: 2000, target: 2800 },
  { name: 'Apr', value: 2780, target: 3000 },
  { name: 'May', value: 1890, target: 2500 },
  { name: 'Jun', value: 2390, target: 2800 },
];

// 1. E-commerce Dashboard
export const EcommerceDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      BarChartCard,
      LineChartCard,
      DonutChartCard,
      VisitorChart,
      LeaderboardWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Dashboard', to: '/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Totala beställningar', value: '2,847' },
        { label: 'Månadens försäljning', value: '45,231 SEK', color: 'text-green-600' },
        { label: 'Aktiva kunder', value: '1,294', color: 'text-blue-600' },
        { label: 'Konverteringsgrad', value: '3.2%', variant: 'secondary' },
      ];

      return {
        breadcrumbs,
        stats,
        revenueData: generateRevenueData(),
        orderData: [
          { category: 'Elektronik', orders: 245, returns: 12 },
          { category: 'Kläder', orders: 189, returns: 23 },
          { category: 'Hem & trädgård', orders: 167, returns: 8 },
          { category: 'Sport', orders: 143, returns: 15 },
        ],
        leaderboardItems: [
          { rank: 1, name: 'iPhone 14', metric: '1,234 sålda', value: '98,720 SEK' },
          { rank: 2, name: 'Samsung Galaxy S23', metric: '987 sålda', value: '78,960 SEK' },
          { rank: 3, name: 'MacBook Air', metric: '567 sålda', value: '68,040 SEK' },
        ],
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="E-handel Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Totala försäljning"
              value="245,870 SEK"
              change="+12.5%"
              change-type="positive"
              description="Jämfört med förra månaden"
              detail="Mål: 250,000 SEK"
              :icon="DollarSign"
            />
            <MetricCard
              title="Nya kunder"
              value="89"
              change="+23.1%"
              change-type="positive"
              description="Denna månad"
              detail="Återkommande: 78%"
              :icon="Users"
            />
            <MetricCard
              title="Beställningar"
              value="1,234"
              change="+5.2%"
              change-type="positive"
              description="Senaste 30 dagarna"
              detail="Genomsnitt: 41/dag"
              :icon="ShoppingCart"
            />
            <MetricCard
              title="Konvertering"
              value="3.2%"
              change="-0.3%"
              change-type="negative"
              description="Besökare till köp"
              detail="Branschsnitt: 2.8%"
              :icon="TrendingUp"
            />
          </div>

          <!-- Charts Row -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BarChartCard
              title="Beställningar per kategori"
              description="Månadsvis översikt"
              :data="orderData"
              :categories="['orders', 'returns']"
              :colors="['oklch(var(--chart-3))', 'oklch(var(--chart-4))']"
              :legend-items="[
                { color: 'bg-chart-3', label: 'Beställningar' },
                { color: 'bg-chart-4', label: 'Returer' }
              ]"
            />
            
            <LineChartCard
              title="Försäljningstrend"
              description="Månatlig utveckling"
              :data="revenueData"
              :categories="['value', 'target']"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))']"
              :legend-items="[
                { color: 'bg-chart-1', label: 'Faktisk försäljning' },
                { color: 'bg-chart-2', label: 'Målsättning' }
              ]"
            />
          </div>

          <!-- Bottom Section -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
              <VisitorChart />
            </div>
            
            <LeaderboardWidget
              title="Toppsäljare"
              description="Mest sålda produkter"
              :items="leaderboardItems"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Complete e-commerce dashboard with sales metrics, order tracking, product performance, and customer analytics.',
      },
    },
  },
};

// 2. Healthcare Dashboard
export const HealthcareDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      GaugeChartWidget,
      DataTableCard,
      HeatMapWidget,
      MilestoneTimelineWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Sjukhus', to: '/hospital' },
        { label: 'Dashboard', to: '/hospital/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Patienter idag', value: '147' },
        { label: 'Akuta fall', value: '23', color: 'text-orange-600' },
        { label: 'Tillgängliga sängar', value: '34', color: 'text-green-600' },
        { label: 'Personal på plats', value: '89', variant: 'secondary' },
      ];

      const patientData = [
        {
          patient: 'Anna Svensson',
          age: 45,
          department: 'Kardiologi',
          status: 'Stabil',
          time: '08:30',
        },
        {
          patient: 'Erik Johansson',
          age: 67,
          department: 'Ortopedi',
          status: 'Observation',
          time: '09:15',
        },
        {
          patient: 'Maria Lindberg',
          age: 32,
          department: 'Akuten',
          status: 'Kritisk',
          time: '10:00',
        },
      ];

      const milestones = [
        {
          title: 'Morron ronder',
          time: '07:00',
          status: 'completed',
          description: 'Alla avdelningar',
        },
        {
          title: 'Operationsschema',
          time: '09:00',
          status: 'in-progress',
          description: '3 planerade ingrepp',
        },
        {
          title: 'Personalträff',
          time: '14:00',
          status: 'pending',
          description: 'Veckoplaneringsmöte',
        },
      ];

      return {
        breadcrumbs,
        stats,
        patientData,
        milestones,
        occupancyRate: 78,
        satisfactionScore: 4.2,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Sjukhus Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Inlagda patienter"
              value="234"
              change="+12"
              change-type="positive"
              description="Jämfört med igår"
              detail="Kapacitet: 85%"
              :icon="Users"
            />
            <MetricCard
              title="Genomsnittlig vårdtid"
              value="4.2 dagar"
              change="-0.3"
              change-type="positive"
              description="Förbättring från förra månaden"
              detail="Målsättning: 4.0 dagar"
              :icon="Activity"
            />
            <MetricCard
              title="Patientnöjdhet"
              value="4.6/5"
              change="+0.2"
              change-type="positive"
              description="Senaste enkäten"
              detail="387 svar"
              :icon="Heart"
            />
            <MetricCard
              title="Akuta fall"
              value="23"
              change="+5"
              change-type="negative"
              description="Sedan midnatt"
              detail="Normalt: 18/dag"
              :icon="Stethoscope"
            />
          </div>

          <!-- Status and Analytics -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GaugeChartWidget
              title="Sängkapacitet"
              :value="occupancyRate"
              :max="100"
              unit="%"
              :thresholds="[
                { value: 70, color: 'green', label: 'Optimal' },
                { value: 85, color: 'orange', label: 'Hög' },
                { value: 95, color: 'red', label: 'Kritisk' }
              ]"
            />
            
            <GaugeChartWidget
              title="Patientnöjdhet"
              :value="satisfactionScore"
              :max="5"
              :decimals="1"
              unit="/5"
              :thresholds="[
                { value: 3.5, color: 'red', label: 'Låg' },
                { value: 4.0, color: 'orange', label: 'Medel' },
                { value: 4.5, color: 'green', label: 'Hög' }
              ]"
            />

            <MilestoneTimelineWidget
              title="Dagens schema"
              description="Viktiga händelser och möten"
              :milestones="milestones"
            />
          </div>

          <!-- Patient Overview -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataTableCard
              title="Aktuella patienter"
              description="Senaste inkomna"
              :data="patientData"
              :columns="[
                { key: 'patient', label: 'Patient' },
                { key: 'department', label: 'Avdelning' },
                { key: 'status', label: 'Status' },
                { key: 'time', label: 'Tid' }
              ]"
            />
            
            <HeatMapWidget
              title="Avdelningsbeläggning"
              description="Realtidsöversikt"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Healthcare dashboard focusing on patient care, bed capacity, staff management, and medical operations.',
      },
    },
  },
};

// 3. Manufacturing Dashboard
export const ManufacturingDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      LineChartCard,
      GaugeChartWidget,
      HeatMapWidget,
      DataTableCard,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Produktion', to: '/manufacturing' },
        { label: 'Dashboard', to: '/manufacturing/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Produktionslinjer aktiva', value: '12/14' },
        { label: 'OEE (Overall Equipment Effectiveness)', value: '87%', color: 'text-green-600' },
        { label: 'Defekter idag', value: '3', color: 'text-orange-600' },
        { label: 'Planerad produktion', value: '2,450 enheter', variant: 'secondary' },
      ];

      const productionData = generateTimeData(6);
      const machineData = [
        { machine: 'Linje A1', status: 'Drift', efficiency: 94, output: '245/h' },
        { machine: 'Linje A2', status: 'Underhåll', efficiency: 0, output: '0/h' },
        { machine: 'Linje B1', status: 'Drift', efficiency: 89, output: '187/h' },
      ];

      return {
        breadcrumbs,
        stats,
        productionData,
        machineData,
        overallOEE: 87,
        qualityScore: 96.8,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Produktions Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Dagens produktion"
              value="1,847"
              change="+156"
              change-type="positive"
              description="Enheter producerade"
              detail="Mål: 2,000 enheter"
              :icon="BarChart3"
            />
            <MetricCard
              title="Maskineffektivitet"
              value="87%"
              change="+2%"
              change-type="positive"
              description="OEE genomsnitt"
              detail="Branschsnitt: 85%"
              :icon="Activity"
            />
            <MetricCard
              title="Kvalitetsindex"
              value="96.8%"
              change="-0.2%"
              change-type="negative"
              description="Godkända enheter"
              detail="Mål: 97%"
              :icon="TrendingUp"
            />
            <MetricCard
              title="Underhållsbehov"
              value="2"
              change="+1"
              change-type="negative"
              description="Maskiner behöver service"
              detail="Planerat: 5 st"
              :icon="Wrench"
            />
          </div>

          <!-- Production Analytics -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
              <LineChartCard
                title="Produktionstrend"
                description="Månadsvis outpututveckling"
                :data="productionData"
                :categories="['value', 'target']"
                :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))']"
                :legend-items="[
                  { color: 'bg-chart-1', label: 'Faktisk produktion' },
                  { color: 'bg-chart-2', label: 'Planerad produktion' }
                ]"
              />
            </div>
            
            <GaugeChartWidget
              title="Overall OEE"
              :value="overallOEE"
              :max="100"
              unit="%"
              :thresholds="[
                { value: 60, color: 'red', label: 'Låg' },
                { value: 80, color: 'orange', label: 'Medel' },
                { value: 90, color: 'green', label: 'Hög' }
              ]"
            />
          </div>

          <!-- Machine Status and Performance -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataTableCard
              title="Maskinstatus"
              description="Realtidsstatus för produktionslinjer"
              :data="machineData"
              :columns="[
                { key: 'machine', label: 'Maskin' },
                { key: 'status', label: 'Status' },
                { key: 'efficiency', label: 'Effektivitet' },
                { key: 'output', label: 'Output' }
              ]"
            />
            
            <HeatMapWidget
              title="Produktionszoner"
              description="Värmeöversikt av fabriksgolvet"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Manufacturing dashboard with production metrics, machine efficiency, quality control, and maintenance tracking.',
      },
    },
  },
};

// 4. Educational Institution Dashboard
export const EducationDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      BarChartCard,
      DonutChartCard,
      LeaderboardWidget,
      MilestoneTimelineWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Skola', to: '/school' },
        { label: 'Dashboard', to: '/school/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Registrerade studenter', value: '1,247' },
        { label: 'Aktiva kurser', value: '89', color: 'text-green-600' },
        { label: 'Genomsnittligt betyg', value: '4.2/5', color: 'text-blue-600' },
        { label: 'Närvarograd', value: '94%', variant: 'secondary' },
      ];

      const attendanceData = [
        { grade: 'År 7', present: 156, absent: 12 },
        { grade: 'År 8', present: 143, absent: 8 },
        { grade: 'År 9', present: 167, absent: 15 },
      ];

      const performanceData = [
        { subject: 'Matematik', average: 4.1 },
        { subject: 'Svenska', average: 4.3 },
        { subject: 'Engelska', average: 4.5 },
        { subject: 'Naturkunskap', average: 3.9 },
      ];

      const topPerformers = [
        { rank: 1, name: 'Anna Karlsson, År 9', metric: 'Genomsnitt', value: '4.8/5' },
        { rank: 2, name: 'Erik Lindström, År 8', metric: 'Genomsnitt', value: '4.7/5' },
        { rank: 3, name: 'Sofia Nilsson, År 7', metric: 'Genomsnitt', value: '4.6/5' },
      ];

      const scheduleEvents = [
        {
          title: 'Morgonappell',
          time: '08:00',
          status: 'completed',
          description: 'Alla årskurser',
        },
        {
          title: 'Föräldramöte År 9',
          time: '15:30',
          status: 'pending',
          description: 'Klassrum A12',
        },
        { title: 'Lärarkonferens', time: '16:00', status: 'pending', description: 'Personalrum' },
      ];

      return {
        breadcrumbs,
        stats,
        attendanceData,
        performanceData,
        topPerformers,
        scheduleEvents,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Skol Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Närvarande idag"
              value="1,163"
              change="+23"
              change-type="positive"
              description="Av totalt 1,247 studenter"
              detail="Närvarograd: 93.3%"
              :icon="Users"
            />
            <MetricCard
              title="Nya antagningar"
              value="87"
              change="+12"
              change-type="positive"
              description="Denna termin"
              detail="Väntelista: 34 st"
              :icon="GraduationCap"
            />
            <MetricCard
              title="Genomsnittsbetyg"
              value="4.2/5"
              change="+0.1"
              change-type="positive"
              description="Alla årskurser"
              detail="Föregående: 4.1/5"
              :icon="BarChart3"
            />
            <MetricCard
              title="Lärare närvarande"
              value="67/72"
              change="-2"
              change-type="negative"
              description="Av totalt anställda"
              detail="Vikarie: 3 st"
              :icon="Users"
            />
          </div>

          <!-- Academic Performance -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BarChartCard
              title="Närvarostatistik"
              description="Per årskurs idag"
              :data="attendanceData"
              :categories="['present', 'absent']"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-4))']"
              :legend-items="[
                { color: 'bg-chart-1', label: 'Närvarande' },
                { color: 'bg-chart-4', label: 'Frånvarande' }
              ]"
            />

            <DonutChartCard
              title="Ämnesresultat"
              description="Genomsnittliga betyg per ämne"
              :data="performanceData"
              category="subject"
              value="average"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))', 'oklch(var(--chart-3))', 'oklch(var(--chart-4))']"
            />
          </div>

          <!-- Performance and Schedule -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LeaderboardWidget
              title="Toppresterande studenter"
              description="Bäst genomsnittliga resultat"
              :items="topPerformers"
            />

            <MilestoneTimelineWidget
              title="Dagens schema"
              description="Viktiga händelser och möten"
              :milestones="scheduleEvents"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Educational dashboard tracking student performance, attendance, course management, and school operations.',
      },
    },
  },
};

// 5. Logistics & Transportation Dashboard
export const LogisticsDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      HeatMapWidget,
      DataTableCard,
      GaugeChartWidget,
      NewsRSSWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Logistik', to: '/logistics' },
        { label: 'Dashboard', to: '/logistics/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Fordon på väg', value: '147' },
        { label: 'Leveranser idag', value: '89', color: 'text-green-600' },
        { label: 'Förseningar', value: '7', color: 'text-orange-600' },
        { label: 'Bränsleförbrukning', value: '2,340L', variant: 'secondary' },
      ];

      const deliveryData = [
        { route: 'Stockholm - Göteborg', driver: 'Lars Eriksson', status: 'På väg', eta: '14:30' },
        { route: 'Malmö - Uppsala', driver: 'Maria Svensson', status: 'Levererat', eta: '12:00' },
        { route: 'Örebro - Västerås', driver: 'Johan Nilsson', status: 'Försenad', eta: '16:15' },
      ];

      return {
        breadcrumbs,
        stats,
        deliveryData,
        fuelEfficiency: 7.2,
        onTimeDelivery: 94,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Logistik Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Leveranser idag"
              value="89"
              change="+12"
              change-type="positive"
              description="Jämfört med igår"
              detail="I tid: 82 leveranser"
              :icon="Truck"
            />
            <MetricCard
              title="Aktiva rutter"
              value="24"
              change="+3"
              change-type="positive"
              description="Pågående transporter"
              detail="Totalt: 67 rutter"
              :icon="Activity"
            />
            <MetricCard
              title="Bränsleeffektivitet"
              value="7.2L/100km"
              change="-0.3L"
              change-type="positive"
              description="Genomsnitt denna månad"
              detail="Mål: 7.0L/100km"
              :icon="TrendingUp"
            />
            <MetricCard
              title="Förseningsgrad"
              value="6%"
              change="+1%"
              change-type="negative"
              description="Av totala leveranser"
              detail="Mål: Under 5%"
              :icon="Users"
            />
          </div>

          <!-- Fleet and Route Management -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GaugeChartWidget
              title="I-tid leveranser"
              :value="onTimeDelivery"
              :max="100"
              unit="%"
              :thresholds="[
                { value: 85, color: 'red', label: 'Kritisk' },
                { value: 95, color: 'orange', label: 'Godkänt' },
                { value: 98, color: 'green', label: 'Utmärkt' }
              ]"
            />

            <GaugeChartWidget
              title="Bränsleförbrukning"
              :value="fuelEfficiency"
              :max="10"
              :decimals="1"
              unit="L/100km"
              :thresholds="[
                { value: 6.5, color: 'green', label: 'Utmärkt' },
                { value: 7.5, color: 'orange', label: 'Normal' },
                { value: 8.5, color: 'red', label: 'Hög' }
              ]"
            />

            <NewsRSSWidget
              title="Trafikuppdateringar"
              description="Aktuell trafikinformation"
              :articles="[
                {
                  title: 'E4 Stockholm avstängd',
                  summary: 'Olycka vid avfart 165',
                  publishedAt: '2024-01-15T10:30:00Z',
                  url: '#'
                },
                {
                  title: 'Förbättrat väglag i Skåne',
                  summary: 'Halkvarningen hävd',
                  publishedAt: '2024-01-15T09:15:00Z',
                  url: '#'
                }
              ]"
            />
          </div>

          <!-- Route Details and Fleet Map -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataTableCard
              title="Pågående leveranser"
              description="Realtidsstatus för aktiva rutter"
              :data="deliveryData"
              :columns="[
                { key: 'route', label: 'Rutt' },
                { key: 'driver', label: 'Förare' },
                { key: 'status', label: 'Status' },
                { key: 'eta', label: 'ETA' }
              ]"
            />
            
            <HeatMapWidget
              title="Flottöversikt"
              description="Geografisk fördelning av fordon"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Logistics dashboard for fleet management, route optimization, delivery tracking, and transportation analytics.',
      },
    },
  },
};

// 6. Financial Services Dashboard
export const FinancialDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      LineChartCard,
      DonutChartCard,
      LeaderboardWidget,
      BookmarkManagerWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Bank', to: '/finance' },
        { label: 'Dashboard', to: '/finance/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Totala tillgångar', value: '45.2M SEK' },
        { label: 'Nya konton idag', value: '23', color: 'text-green-600' },
        { label: 'Transaktioner/tim', value: '1,847', color: 'text-blue-600' },
        { label: 'Riskbedömning', value: 'Låg', variant: 'secondary' },
      ];

      const portfolioData = generateRevenueData();

      const assetDistribution = [
        { category: 'Aktier', value: 45 },
        { category: 'Obligationer', value: 25 },
        { category: 'Fastigheter', value: 20 },
        { category: 'Kontanter', value: 10 },
      ];

      const topInvestments = [
        { rank: 1, name: 'Volvo AB', metric: 'Avkastning', value: '+12.4%' },
        { rank: 2, name: 'Ericsson', metric: 'Avkastning', value: '+8.7%' },
        { rank: 3, name: 'H&M', metric: 'Avkastning', value: '+6.2%' },
      ];

      const quickLinks = [
        { title: 'Kontouppsättning', url: '/finance/accounts', category: 'Konton' },
        { title: 'Riskanalys', url: '/finance/risk', category: 'Verktyg' },
        { title: 'Marknadsdata', url: '/finance/market', category: 'Data' },
        { title: 'Regleringsrapporter', url: '/finance/compliance', category: 'Rapporter' },
      ];

      return {
        breadcrumbs,
        stats,
        portfolioData,
        assetDistribution,
        topInvestments,
        quickLinks,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Finansiell Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Portföljvärde"
              value="12.8M SEK"
              change="+234K"
              change-type="positive"
              description="Sedan förra månaden"
              detail="YTD: +5.7%"
              :icon="PiggyBank"
            />
            <MetricCard
              title="Aktiva klienter"
              value="2,847"
              change="+89"
              change-type="positive"
              description="Nya denna månad"
              detail="Retention: 97%"
              :icon="Users"
            />
            <MetricCard
              title="Månadsavkastning"
              value="+2.1%"
              change="+0.3%"
              change-type="positive"
              description="Över benchmark"
              detail="Benchmark: 1.8%"
              :icon="TrendingUp"
            />
            <MetricCard
              title="Riskexponering"
              value="Måttlig"
              change="Oförändrat"
              change-type="positive"
              description="VaR 95%: 1.2%"
              detail="inom gränser"
              :icon="Activity"
            />
          </div>

          <!-- Portfolio and Asset Analysis -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LineChartCard
              title="Portföljutveckling"
              description="6 månaders prestanda"
              :data="portfolioData"
              :categories="['value', 'target']"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))']"
              :legend-items="[
                { color: 'bg-chart-1', label: 'Portföljvärde' },
                { color: 'bg-chart-2', label: 'Benchmark' }
              ]"
            />

            <DonutChartCard
              title="Tillgångsfördelning"
              description="Portföljens sammansättning"
              :data="assetDistribution"
              category="category"
              value="value"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))', 'oklch(var(--chart-3))', 'oklch(var(--chart-4))']"
            />
          </div>

          <!-- Investment Performance and Tools -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LeaderboardWidget
              title="Bästa investeringar"
              description="Högst avkastning senaste månaden"
              :items="topInvestments"
            />

            <BookmarkManagerWidget
              title="Snabblänkar"
              description="Ofta använda verktyg och rapporter"
              :bookmarks="quickLinks"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Financial services dashboard for portfolio management, risk analysis, client tracking, and investment performance.',
      },
    },
  },
};

// 7. Real Estate Dashboard
export const RealEstateDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      BarChartCard,
      HeatMapWidget,
      DataTableCard,
      WeatherTimeWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Fastigheter', to: '/realestate' },
        { label: 'Dashboard', to: '/realestate/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Totala fastigheter', value: '247' },
        { label: 'Uthyrningsgrad', value: '94%', color: 'text-green-600' },
        { label: 'Månadshyra', value: '2.8M SEK', color: 'text-blue-600' },
        { label: 'Underhållsbehov', value: '12', variant: 'secondary' },
      ];

      const propertyData = [
        { type: 'Bostäder', occupied: 145, vacant: 12 },
        { type: 'Kommersiellt', occupied: 67, vacant: 8 },
        { type: 'Industri', occupied: 23, vacant: 2 },
      ];

      const maintenanceRequests = [
        { property: 'Storgatan 12', type: 'VVS', priority: 'Hög', date: '2024-01-15' },
        { property: 'Malmövägen 5', type: 'El', priority: 'Medel', date: '2024-01-16' },
        { property: 'Centrum Plaza', type: 'Värme', priority: 'Låg', date: '2024-01-17' },
      ];

      return {
        breadcrumbs,
        stats,
        propertyData,
        maintenanceRequests,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Fastighets Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Månadshyror"
              value="2.8M SEK"
              change="+127K"
              change-type="positive"
              description="Jämfört med förra månaden"
              detail="Genomsnitt: 11,340 SEK/m²"
              :icon="Building2"
            />
            <MetricCard
              title="Uthyrningsgrad"
              value="94%"
              change="+2%"
              change-type="positive"
              description="Av total yta"
              detail="Vakanta: 15 objekt"
              :icon="TrendingUp"
            />
            <MetricCard
              title="Nya kontrakt"
              value="18"
              change="+5"
              change-type="positive"
              description="Denna månad"
              detail="Uppsägningstid: 3 mån"
              :icon="Users"
            />
            <MetricCard
              title="Underhållskostnad"
              value="234K SEK"
              change="+45K"
              change-type="negative"
              description="Denna månad"
              detail="Budgeterat: 180K"
              :icon="Wrench"
            />
          </div>

          <!-- Property Overview and Analytics -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
              <BarChartCard
                title="Uthyrningsstatus"
                description="Per fastighetstyp"
                :data="propertyData"
                :categories="['occupied', 'vacant']"
                :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-4))']"
                :legend-items="[
                  { color: 'bg-chart-1', label: 'Uthyrda' },
                  { color: 'bg-chart-4', label: 'Vakanta' }
                ]"
              />
            </div>

            <WeatherTimeWidget />
          </div>

          <!-- Maintenance and Property Map -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataTableCard
              title="Underhållsbehov"
              description="Pågående och planerade åtgärder"
              :data="maintenanceRequests"
              :columns="[
                { key: 'property', label: 'Fastighet' },
                { key: 'type', label: 'Typ' },
                { key: 'priority', label: 'Prioritet' },
                { key: 'date', label: 'Datum' }
              ]"
            />
            
            <HeatMapWidget
              title="Fastighetsportfölj"
              description="Geografisk översikt"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Real estate dashboard for property management, occupancy tracking, maintenance scheduling, and rental analytics.',
      },
    },
  },
};

// 8. Executive/CEO Dashboard
export const ExecutiveDashboard: Story = {
  render: () => ({
    components: {
      StandardHeader,
      MetricCard,
      LineChartCard,
      DonutChartCard,
      LeaderboardWidget,
      MilestoneTimelineWidget,
      NewsRSSWidget,
    },
    setup() {
      const breadcrumbs: UIBreadcrumbItem[] = [
        { label: 'Företagsledning', to: '/executive' },
        { label: 'Dashboard', to: '/executive/dashboard', isCurrentPage: true },
      ];

      const stats: Stat[] = [
        { label: 'Månadsomsättning', value: '12.4M SEK' },
        { label: 'EBITDA-marginal', value: '18.7%', color: 'text-green-600' },
        { label: 'Aktiva projekt', value: '23', color: 'text-blue-600' },
        { label: 'Medarbetarnöjdhet', value: '4.2/5', variant: 'secondary' },
      ];

      const revenueData = generateRevenueData();

      const departmentPerformance = [
        { department: 'Försäljning', performance: 112 },
        { department: 'Marketing', performance: 95 },
        { department: 'Utveckling', performance: 103 },
        { department: 'Support', performance: 87 },
      ];

      const keyInitiatives = [
        { rank: 1, name: 'Produktlansering Q2', metric: 'Progress', value: '87%' },
        { rank: 2, name: 'Digital transformation', metric: 'Progress', value: '72%' },
        { rank: 3, name: 'Expansion DACH', metric: 'Progress', value: '45%' },
      ];

      const upcomingMilestones = [
        {
          title: 'Styrelsmöte',
          time: '10:00',
          status: 'pending',
          description: 'Kvartalsrapport Q4',
        },
        {
          title: 'All-hands meeting',
          time: '15:00',
          status: 'pending',
          description: 'Företagsuppdatering',
        },
        {
          title: 'Investerarmöte',
          time: '16:30',
          status: 'pending',
          description: 'Funding Round B',
        },
      ];

      return {
        breadcrumbs,
        stats,
        revenueData,
        departmentPerformance,
        keyInitiatives,
        upcomingMilestones,
      };
    },
    template: `
      <div class="min-h-screen bg-background">
        <StandardHeader 
          title="Verkställande Dashboard"
          :breadcrumbs="breadcrumbs"
          :stats="stats"
          show-stats
        />
        
        <div class="p-6 space-y-6">
          <!-- Executive Metrics Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Nettoomsättning"
              value="12.4M SEK"
              change="+8.7%"
              change-type="positive"
              description="vs förra kvartalet"
              detail="Prognos: 14.2M Q2"
              :icon="DollarSign"
            />
            <MetricCard
              title="Totala medarbetare"
              value="247"
              change="+12"
              change-type="positive"
              description="Nya anställningar"
              detail="Omsättning: 4.2%"
              :icon="Users"
            />
            <MetricCard
              title="Marknadsandel"
              value="23.4%"
              change="+1.2%"
              change-type="positive"
              description="I vår sektor"
              detail="Mål Q2: 25%"
              :icon="TrendingUp"
            />
            <MetricCard
              title="NPS Score"
              value="67"
              change="+5"
              change-type="positive"
              description="Kundnöjdhet"
              detail="Branschsnitt: 52"
              :icon="Activity"
            />
          </div>

          <!-- High-Level Analytics -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LineChartCard
              title="Intäktstrend"
              description="Kvartalsvis utveckling och prognos"
              :data="revenueData"
              :categories="['value', 'target']"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))']"
              :legend-items="[
                { color: 'bg-chart-1', label: 'Faktisk intäkt' },
                { color: 'bg-chart-2', label: 'Målinkomst' }
              ]"
            />

            <DonutChartCard
              title="Avdelningsprestanda"
              description="Måluppfyllelse i % mot budget"
              :data="departmentPerformance"
              category="department"
              value="performance"
              :colors="['oklch(var(--chart-1))', 'oklch(var(--chart-2))', 'oklch(var(--chart-3))', 'oklch(var(--chart-4))']"
            />
          </div>

          <!-- Strategic Overview -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <LeaderboardWidget
              title="Strategiska initiativ"
              description="Viktiga projekt och framsteg"
              :items="keyInitiatives"
            />

            <MilestoneTimelineWidget
              title="Dagens agenda"
              description="Kommande möten och händelser"
              :milestones="upcomingMilestones"
            />

            <NewsRSSWidget
              title="Branschnyheter"
              description="Relevant marknadsinformation"
              :articles="[
                {
                  title: 'Ny AI-reglering EU',
                  summary: 'Påverkan på teknikbolag',
                  publishedAt: '2024-01-15T08:00:00Z',
                  url: '#'
                },
                {
                  title: 'Marknadsrapport Q4',
                  summary: 'Tillväxtprognos 2024',
                  publishedAt: '2024-01-14T16:30:00Z',
                  url: '#'
                }
              ]"
            />
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Executive dashboard providing high-level business metrics, strategic initiatives, department performance, and market intelligence for C-level decision making.',
      },
    },
  },
};
