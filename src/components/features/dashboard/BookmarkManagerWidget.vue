<script setup lang="ts">
import { type Component, computed, ref } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Separator } from '@/ui/separator';
import {
  BarChart3,
  Bookmark,
  ExternalLink,
  FileText,
  Folder,
  Globe,
  Plus,
  Search,
  Settings,
  Star,
  Users,
} from 'lucide-vue-next';

interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  description: string;
  category: 'reports' | 'docs' | 'tools' | 'external' | 'dashboards';
  isFavorite: boolean;
  lastAccessed: string;
  accessCount: number;
  tags: string[];
}

interface BookmarkCategory {
  key: string;
  label: string;
  icon: Component;
  count: number;
}

interface BookmarkManagerProps {
  title?: string;
  maxItems?: number;
  showSearch?: boolean;
  showCategories?: boolean;
}

const props = withDefaults(defineProps<BookmarkManagerProps>(), {
  title: 'Quick Bookmarks',
  maxItems: 8,
  showSearch: true,
  showCategories: true,
});

const searchQuery = ref('');
const selectedCategory = ref<string>('all');

// Mock bookmark data
const bookmarks: BookmarkItem[] = [
  {
    id: '1',
    title: 'Monthly Sales Report',
    url: '/reports/sales/monthly',
    description: 'Comprehensive monthly sales analytics and trends',
    category: 'reports',
    isFavorite: true,
    lastAccessed: '2 hours ago',
    accessCount: 42,
    tags: ['sales', 'analytics', 'monthly'],
  },
  {
    id: '2',
    title: 'API Documentation',
    url: '/docs/api/v2',
    description: 'Complete API reference and integration guide',
    category: 'docs',
    isFavorite: true,
    lastAccessed: '5 hours ago',
    accessCount: 28,
    tags: ['api', 'documentation', 'development'],
  },
  {
    id: '3',
    title: 'User Analytics Dashboard',
    url: '/dashboards/user-analytics',
    description: 'Real-time user behavior and engagement metrics',
    category: 'dashboards',
    isFavorite: false,
    lastAccessed: '1 day ago',
    accessCount: 15,
    tags: ['users', 'analytics', 'behavior'],
  },
  {
    id: '4',
    title: 'Team Directory',
    url: '/tools/directory',
    description: 'Company-wide employee directory and contact info',
    category: 'tools',
    isFavorite: false,
    lastAccessed: '3 days ago',
    accessCount: 8,
    tags: ['team', 'contacts', 'directory'],
  },
  {
    id: '5',
    title: 'System Status Page',
    url: 'https://status.company.com',
    description: 'Live system status and uptime monitoring',
    category: 'external',
    isFavorite: true,
    lastAccessed: '1 hour ago',
    accessCount: 67,
    tags: ['status', 'monitoring', 'uptime'],
  },
  {
    id: '6',
    title: 'Design System Guide',
    url: '/docs/design-system',
    description: 'Component library and design guidelines',
    category: 'docs',
    isFavorite: false,
    lastAccessed: '2 days ago',
    accessCount: 12,
    tags: ['design', 'components', 'guidelines'],
  },
  {
    id: '7',
    title: 'Performance Dashboard',
    url: '/dashboards/performance',
    description: 'Application performance metrics and alerts',
    category: 'dashboards',
    isFavorite: true,
    lastAccessed: '6 hours ago',
    accessCount: 31,
    tags: ['performance', 'metrics', 'monitoring'],
  },
  {
    id: '8',
    title: 'Customer Feedback Portal',
    url: '/tools/feedback',
    description: 'Customer reviews and feedback management',
    category: 'tools',
    isFavorite: false,
    lastAccessed: '4 days ago',
    accessCount: 6,
    tags: ['feedback', 'customers', 'reviews'],
  },
];

// Categories configuration
const categories: BookmarkCategory[] = [
  { key: 'all', label: 'All', icon: Bookmark, count: bookmarks.length },
  {
    key: 'reports',
    label: 'Reports',
    icon: BarChart3,
    count: bookmarks.filter(b => b.category === 'reports').length,
  },
  {
    key: 'dashboards',
    label: 'Dashboards',
    icon: Folder,
    count: bookmarks.filter(b => b.category === 'dashboards').length,
  },
  {
    key: 'docs',
    label: 'Documentation',
    icon: FileText,
    count: bookmarks.filter(b => b.category === 'docs').length,
  },
  {
    key: 'tools',
    label: 'Tools',
    icon: Settings,
    count: bookmarks.filter(b => b.category === 'tools').length,
  },
  {
    key: 'external',
    label: 'External',
    icon: Globe,
    count: bookmarks.filter(b => b.category === 'external').length,
  },
];

// Filter bookmarks based on search and category
const filteredBookmarks = computed(() => {
  let filtered = bookmarks;

  // Filter by category
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(bookmark => bookmark.category === selectedCategory.value);
  }

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      bookmark =>
        bookmark.title.toLowerCase().includes(query) ||
        bookmark.description.toLowerCase().includes(query) ||
        bookmark.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }

  // Sort by favorites first, then by access count
  return filtered
    .sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      return b.accessCount - a.accessCount;
    })
    .slice(0, props.maxItems);
});

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'reports':
      return BarChart3;
    case 'dashboards':
      return Folder;
    case 'docs':
      return FileText;
    case 'tools':
      return Settings;
    case 'external':
      return Globe;
    default:
      return Bookmark;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'reports':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'dashboards':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'docs':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    case 'tools':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    case 'external':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const toggleFavorite = (bookmarkId: string) => {
  const bookmark = bookmarks.find(b => b.id === bookmarkId);
  if (bookmark) {
    bookmark.isFavorite = !bookmark.isFavorite;
  }
};

const openBookmark = (bookmark: BookmarkItem) => {
  // Increment access count
  bookmark.accessCount++;
  bookmark.lastAccessed = 'Just now';

  // Open URL (in real app, would navigate or open in new tab)
  console.log('Opening bookmark:', bookmark.url);
};

const favoriteCount = computed(() => bookmarks.filter(b => b.isFavorite).length);
</script>

<template>
  <Card class="h-fit">
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Bookmark class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">{{ title }}</CardTitle>
        </div>
        <div class="flex items-center gap-1">
          <Badge variant="outline" class="h-4 px-1.5">{{ favoriteCount }} favorites</Badge>
          <Button variant="ghost" size="sm" class="h-6 w-6 p-0">
            <Plus class="h-3 w-3" />
          </Button>
        </div>
      </div>

      <!-- Search -->
      <div v-if="showSearch" class="relative mt-2">
        <Search class="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
        <Input
          v-model="searchQuery"
          placeholder="Search bookmarks..."
          class="h-7 pl-7 text-form-input"
        />
      </div>

      <!-- Category Filters -->
      <div v-if="showCategories" class="flex flex-wrap gap-1 mt-2">
        <Button
          v-for="category in categories.slice(0, 4)"
          :key="category.key"
          :variant="selectedCategory === category.key ? 'default' : 'ghost'"
          size="sm"
          class="h-6 px-2"
          @click="selectedCategory = category.key"
        >
          <component :is="category.icon" class="h-3 w-3 mr-1" />
          {{ category.label }}
          <Badge v-if="category.count > 0" variant="secondary" class="ml-1 h-3 px-1">
            {{ category.count }}
          </Badge>
        </Button>
      </div>
    </CardHeader>

    <CardContent class="p-0">
      <div class="max-h-80 overflow-y-auto px-6">
        <div class="space-y-2">
          <div
            v-for="(bookmark, index) in filteredBookmarks"
            :key="bookmark.id"
            class="group cursor-pointer p-2 rounded-lg hover:bg-muted/50 transition-colors"
            @click="openBookmark(bookmark)"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-3 flex-1 min-w-0">
                <component
                  :is="getCategoryIcon(bookmark.category)"
                  class="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5"
                />

                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <h4 class="text-body font-medium truncate">{{ bookmark.title }}</h4>
                    <Star
                      :class="[
                        'h-3 w-3 cursor-pointer transition-colors',
                        bookmark.isFavorite
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-muted-foreground hover:text-yellow-500',
                      ]"
                      @click.stop="toggleFavorite(bookmark.id)"
                    />
                  </div>

                  <p class="text-caption line-clamp-1 mb-2">
                    {{ bookmark.description }}
                  </p>

                  <div class="flex items-center gap-2">
                    <Badge :class="[getCategoryColor(bookmark.category), 'h-4 px-1.5']">
                      {{ bookmark.category }}
                    </Badge>

                    <span class="text-caption">
                      {{ bookmark.lastAccessed }}
                    </span>

                    <div class="flex items-center gap-1 text-caption">
                      <Users class="h-3 w-3" />
                      <span>{{ bookmark.accessCount }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                class="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                @click.stop="openBookmark(bookmark)"
              >
                <ExternalLink class="h-3 w-3" />
              </Button>
            </div>

            <Separator v-if="index < filteredBookmarks.length - 1" class="mt-2" />
          </div>

          <!-- Empty state -->
          <div v-if="filteredBookmarks.length === 0" class="text-center py-8 text-muted-foreground">
            <Bookmark class="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p class="text-body">No bookmarks found</p>
            <p class="text-caption">Try adjusting your search or category filter</p>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="px-6 py-3 border-t bg-muted/20">
        <div class="flex items-center justify-between">
          <div class="text-caption">
            {{ filteredBookmarks.length }} of {{ bookmarks.length }} bookmarks
          </div>
          <Button variant="outline" size="sm" class="h-6 px-2">
            <Plus class="h-3 w-3 mr-1" />
            Add Bookmark
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
