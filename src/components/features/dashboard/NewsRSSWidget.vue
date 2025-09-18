<script setup lang="ts">
import { computed, ref } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Button } from '@/ui/button';
import { Separator } from '@/ui/separator';
import { Clock, ExternalLink, Newspaper } from 'lucide-vue-next';

interface NewsItem {
  id: string;
  title: string;
  source: string;
  category: 'tech' | 'business' | 'industry' | 'company';
  publishedAt: string;
  summary: string;
  url: string;
  isRead?: boolean;
}

const selectedCategory = ref<string>('all');

// Mock RSS/News data
const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'Vue 3.5 Released with New Performance Improvements',
    source: 'Vue.js News',
    category: 'tech',
    publishedAt: '2 hours ago',
    summary:
      'Latest Vue.js update brings significant performance enhancements and new developer tools.',
    url: '#',
    isRead: false,
  },
  {
    id: '2',
    title: 'TypeScript 5.3 Introduces Advanced Type Features',
    source: 'Microsoft Dev Blog',
    category: 'tech',
    publishedAt: '4 hours ago',
    summary: 'New TypeScript release focuses on improved type inference and developer experience.',
    url: '#',
    isRead: true,
  },
  {
    id: '3',
    title: 'Q4 Financial Results Show Strong Growth',
    source: 'Company News',
    category: 'company',
    publishedAt: '1 day ago',
    summary: 'Fourth quarter results exceed expectations with 25% revenue growth year-over-year.',
    url: '#',
    isRead: false,
  },
  {
    id: '4',
    title: 'Industry Report: SaaS Market Trends 2024',
    source: 'TechCrunch',
    category: 'industry',
    publishedAt: '1 day ago',
    summary: 'Comprehensive analysis of SaaS market trends and predictions for the coming year.',
    url: '#',
    isRead: false,
  },
  {
    id: '5',
    title: 'New Partnership Announced with Leading Cloud Provider',
    source: 'Company News',
    category: 'business',
    publishedAt: '2 days ago',
    summary: 'Strategic partnership aims to enhance our cloud infrastructure and global reach.',
    url: '#',
    isRead: true,
  },
];

const categories = [
  { value: 'all', label: 'All News', count: newsItems.length },
  {
    value: 'tech',
    label: 'Tech',
    count: newsItems.filter(item => item.category === 'tech').length,
  },
  {
    value: 'company',
    label: 'Company',
    count: newsItems.filter(item => item.category === 'company').length,
  },
  {
    value: 'business',
    label: 'Business',
    count: newsItems.filter(item => item.category === 'business').length,
  },
  {
    value: 'industry',
    label: 'Industry',
    count: newsItems.filter(item => item.category === 'industry').length,
  },
];

const filteredNews = computed(() =>
  selectedCategory.value === 'all'
    ? newsItems
    : newsItems.filter(item => item.category === selectedCategory.value)
);

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'tech':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'business':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'industry':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    case 'company':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

const updateFilter = (category: string) => {
  selectedCategory.value = category;
};

const markAsRead = (itemId: string) => {
  const item = newsItems.find(item => item.id === itemId);
  if (item) {
    item.isRead = true;
  }
};
</script>

<template>
  <Card class="h-fit">
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Newspaper class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">News Feed</CardTitle>
        </div>
        <Badge variant="secondary" class="h-4">
          {{ filteredNews.filter(item => !item.isRead).length }} unread
        </Badge>
      </div>

      <!-- Category Filters -->
      <div class="flex flex-wrap gap-1 mt-2">
        <Button
          v-for="category in categories"
          :key="category.value"
          :variant="selectedCategory === category.value ? 'default' : 'ghost'"
          size="sm"
          class="h-6 px-2"
          @click="updateFilter(category.value)"
        >
          {{ category.label }}
          <Badge v-if="category.count > 0" variant="secondary" class="ml-1 h-3 px-1">
            {{ category.count }}
          </Badge>
        </Button>
      </div>
    </CardHeader>

    <CardContent class="p-0">
      <div class="max-h-80 overflow-y-auto px-6">
        <div class="space-y-3">
          <div v-for="(item, index) in filteredNews" :key="item.id" class="group">
            <div
              class="cursor-pointer p-2 rounded-lg hover:bg-muted/50 transition-colors"
              :class="{ 'opacity-60': item.isRead }"
              @click="markAsRead(item.id)"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <Badge
                      variant="secondary"
                      :class="[getCategoryColor(item.category), 'h-4 text-caption px-1.5']"
                    >
                      {{ item.category }}
                    </Badge>
                    <div class="flex items-center gap-1 text-caption">
                      <Clock class="h-3 w-3" />
                      {{ item.publishedAt }}
                    </div>
                  </div>

                  <h4
                    class="text-body font-medium leading-tight mb-1"
                    :class="{ 'font-normal': item.isRead }"
                  >
                    {{ item.title }}
                  </h4>

                  <p class="text-caption line-clamp-2">
                    {{ item.summary }}
                  </p>

                  <div class="flex items-center justify-between mt-2">
                    <span class="text-caption">{{ item.source }}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      class="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ExternalLink class="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator v-if="index < filteredNews.length - 1" class="my-2" />
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
