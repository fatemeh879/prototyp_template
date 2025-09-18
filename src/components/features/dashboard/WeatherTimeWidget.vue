<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Clock, Cloud, CloudRain, CloudSnow, Sun } from 'lucide-vue-next';

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy';
  humidity: number;
  timezone: string;
  time: string;
}

const currentTime = ref(new Date());
let timeInterval: ReturnType<typeof setInterval>;

// Mock weather data for different office locations
const weatherData: WeatherData[] = [
  {
    city: 'Stockholm',
    country: 'SE',
    temperature: 18,
    condition: 'cloudy',
    humidity: 65,
    timezone: 'CET',
    time: new Date(Date.now() + 1 * 60 * 60 * 1000).toLocaleTimeString('sv-SE', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  },
  {
    city: 'London',
    country: 'UK',
    temperature: 15,
    condition: 'rainy',
    humidity: 78,
    timezone: 'GMT',
    time: new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  },
  {
    city: 'New York',
    country: 'US',
    temperature: 22,
    condition: 'sunny',
    humidity: 45,
    timezone: 'EST',
    time: new Date(Date.now() - 5 * 60 * 60 * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  },
];

const getWeatherIcon = (condition: string) => {
  switch (condition) {
    case 'sunny':
      return Sun;
    case 'cloudy':
      return Cloud;
    case 'rainy':
      return CloudRain;
    case 'snowy':
      return CloudSnow;
    default:
      return Sun;
  }
};

const getWeatherColor = (condition: string) => {
  switch (condition) {
    case 'sunny':
      return 'text-yellow-500';
    case 'cloudy':
      return 'text-gray-500';
    case 'rainy':
      return 'text-blue-500';
    case 'snowy':
      return 'text-blue-300';
    default:
      return 'text-gray-500';
  }
};

onMounted(() => {
  timeInterval = setInterval(() => {
    currentTime.value = new Date();
    // Update times for each location
    weatherData.forEach(location => {
      const offset = location.timezone === 'CET' ? 1 : location.timezone === 'GMT' ? 0 : -5;
      location.time = new Date(Date.now() + offset * 60 * 60 * 1000).toLocaleTimeString(
        location.country === 'SE' ? 'sv-SE' : location.country === 'UK' ? 'en-GB' : 'en-US',
        { hour: '2-digit', minute: '2-digit' }
      );
    });
  }, 60000); // Update every minute
});

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval);
  }
});
</script>

<template>
  <Card>
    <CardHeader class="pb-3">
      <div class="flex items-center gap-2">
        <Clock class="h-4 w-4 text-muted-foreground" />
        <CardTitle class="text-table-header">Global Offices</CardTitle>
      </div>
    </CardHeader>
    <CardContent class="space-y-3">
      <div
        v-for="location in weatherData"
        :key="location.city"
        class="flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <component
            :is="getWeatherIcon(location.condition)"
            :class="['h-5 w-5', getWeatherColor(location.condition)]"
          />
          <div>
            <div class="text-body font-medium">{{ location.city }}</div>
            <div class="text-caption">{{ location.timezone }}</div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-body font-medium">{{ location.time }}</div>
          <div class="flex items-center gap-1">
            <span class="text-caption">{{ location.temperature }}°C</span>
            <Badge variant="secondary" class="h-4">{{ location.humidity }}%</Badge>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
