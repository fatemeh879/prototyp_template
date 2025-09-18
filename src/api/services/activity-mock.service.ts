import type {
  Activity,
  ActivityUser,
  CreateActivityRequest,
  Customer,
  KanbanData,
  PaginatedResponse,
  Quote,
  UpdateActivityRequest,
} from '@/types/domain';
import type { ApiResponse } from '@/types/api';

export class ActivityMockService {
  private activities: Activity[] = [];
  private customers: Customer[] = [];
  private quotes: Quote[] = [];
  private users: ActivityUser[] = [];

  async initialize(): Promise<void> {
    try {
      // Load all mock data
      const [activitiesResponse, customersResponse, quotesResponse, usersResponse] =
        await Promise.all([
          fetch('/src/assets/data/activities.json'),
          fetch('/src/assets/data/customers.json'),
          fetch('/src/assets/data/quotes.json'),
          fetch('/src/assets/data/activity-users.json'),
        ]);

      const [activitiesData, customersData, quotesData, usersData] = await Promise.all([
        activitiesResponse.json(),
        customersResponse.json(),
        quotesResponse.json(),
        usersResponse.json(),
      ]);

      this.activities = activitiesData;
      this.customers = customersData;
      this.quotes = quotesData;
      this.users = usersData;

      // Enrich activities with related data
      this.activities = this.activities.map(activity => ({
        ...activity,
        customer: this.customers.find(c => c.customerId === activity.customerId),
        quote: activity.quoteId ? this.quotes.find(q => q.quoteId === activity.quoteId) : null,
        owner: this.users.find(u => u.userId === activity.ownerUserId),
      }));
    } catch (error) {
      console.error('Failed to initialize mock service:', error);
    }
  }

  async getAll(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    customerId?: string;
    quoteId?: string;
    status?: string;
    activityType?: string;
    ownerUserId?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<PaginatedResponse<Activity>>> {
    let filtered = [...this.activities];

    // Apply filters
    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        activity =>
          activity.title.toLowerCase().includes(search) ||
          activity.description?.toLowerCase().includes(search) ||
          activity.customer?.customerName.toLowerCase().includes(search)
      );
    }

    if (params?.customerId) {
      filtered = filtered.filter(activity => activity.customerId === params.customerId);
    }

    if (params?.quoteId) {
      filtered = filtered.filter(activity => activity.quoteId === params.quoteId);
    }

    if (params?.status && params.status !== 'all') {
      filtered = filtered.filter(activity => activity.status === params.status);
    }

    if (params?.activityType && params.activityType !== 'all') {
      filtered = filtered.filter(activity => activity.activityType === params.activityType);
    }

    if (params?.ownerUserId && params.ownerUserId !== 'all') {
      filtered = filtered.filter(activity => activity.ownerUserId === params.ownerUserId);
    }

    // Apply sorting
    if (params?.sort) {
      filtered.sort((a, b) => {
        const aValue = (a as any)[params.sort!];
        const bValue = (b as any)[params.sort!];
        const order = params.order === 'desc' ? -1 : 1;

        if (aValue < bValue) return -1 * order;
        if (aValue > bValue) return 1 * order;
        return 0;
      });
    }

    // Apply pagination
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 50;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return {
      success: true,
      data: {
        data: paginatedData,
        pagination: {
          page,
          pageSize,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / pageSize),
        },
      },
    };
  }

  async getById(id: string): Promise<ApiResponse<Activity | null>> {
    const activity = this.activities.find(a => a.activityId === id);
    return {
      success: true,
      data: activity || null,
    };
  }

  async getKanbanData(params?: {
    ownerUserId?: string;
    search?: string;
  }): Promise<ApiResponse<KanbanData>> {
    let filtered = [...this.activities];

    if (params?.ownerUserId && params.ownerUserId !== 'all') {
      filtered = filtered.filter(activity => activity.ownerUserId === params.ownerUserId);
    }

    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        activity =>
          activity.title.toLowerCase().includes(search) ||
          activity.description?.toLowerCase().includes(search)
      );
    }

    return {
      success: true,
      data: {
        inquiry: filtered.filter(a => a.status === 'inquiry'),
        quote: filtered.filter(a => a.status === 'quote'),
        delivery: filtered.filter(a => a.status === 'delivery'),
        completed: filtered.filter(a => a.status === 'completed'),
      },
    };
  }

  async getTaskList(params: {
    period: 'today' | 'week';
    ownerUserId?: string;
    all?: boolean;
  }): Promise<ApiResponse<Activity[]>> {
    const now = new Date();
    let filtered = [...this.activities];

    // Filter by period
    if (params.period === 'today') {
      const today = now.toISOString().split('T')[0];
      filtered = filtered.filter(
        activity => activity.date.startsWith(today) || activity.followUpDate?.startsWith(today)
      );
    } else if (params.period === 'week') {
      const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);

      filtered = filtered.filter(activity => {
        const activityDate = new Date(activity.date);
        const followUpDate = activity.followUpDate ? new Date(activity.followUpDate) : null;
        return (
          (activityDate >= weekStart && activityDate < weekEnd) ||
          (followUpDate && followUpDate >= weekStart && followUpDate < weekEnd)
        );
      });
    }

    // Filter by owner
    if (params.ownerUserId && !params.all) {
      filtered = filtered.filter(activity => activity.ownerUserId === params.ownerUserId);
    }

    return {
      success: true,
      data: filtered,
    };
  }

  async create(data: CreateActivityRequest): Promise<ApiResponse<Activity>> {
    const newActivity: Activity = {
      activityId: `ACT-${Date.now()}`,
      customerId: data.customerId,
      quoteId: data.quoteId === 'none' ? null : data.quoteId,
      activityType: data.activityType,
      title: data.title,
      description: data.description || null,
      date: data.date,
      followUpDate: data.followUpDate || null,
      ownerUserId: 'USER-001', // Mock current user
      status: data.status || 'inquiry',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      customer: this.customers.find(c => c.customerId === data.customerId),
      quote:
        data.quoteId && data.quoteId !== 'none'
          ? this.quotes.find(q => q.quoteId === data.quoteId)
          : null,
      owner: this.users.find(u => u.userId === 'USER-001'),
    };

    this.activities.push(newActivity);
    return {
      success: true,
      data: newActivity,
    };
  }

  async update(id: string, data: UpdateActivityRequest): Promise<ApiResponse<Activity>> {
    const index = this.activities.findIndex(a => a.activityId === id);
    if (index === -1) {
      return {
        success: false,
        error: { message: 'Activity not found', code: 'NOT_FOUND' },
        data: null,
      };
    }

    const updatedActivity = {
      ...this.activities[index],
      ...data,
      quoteId: data.quoteId === 'none' ? null : data.quoteId,
      updatedAt: new Date().toISOString(),
      customer: data.customerId
        ? this.customers.find(c => c.customerId === data.customerId)
        : this.activities[index].customer,
      quote:
        data.quoteId && data.quoteId !== 'none'
          ? this.quotes.find(q => q.quoteId === data.quoteId)
          : null,
    };

    this.activities[index] = updatedActivity;
    return {
      success: true,
      data: updatedActivity,
    };
  }

  async updateStatus(activityId: string, status: string): Promise<ApiResponse<Activity>> {
    return this.update(activityId, { status: status as any });
  }

  async delete(id: string): Promise<ApiResponse<boolean>> {
    const index = this.activities.findIndex(a => a.activityId === id);
    if (index === -1) {
      return {
        success: false,
        error: { message: 'Activity not found', code: 'NOT_FOUND' },
        data: false,
      };
    }

    this.activities.splice(index, 1);
    return {
      success: true,
      data: true,
    };
  }

  // Customer methods
  async getCustomers(): Promise<ApiResponse<Customer[]>> {
    return {
      success: true,
      data: this.customers,
    };
  }

  // Quote methods
  async getQuotes(): Promise<ApiResponse<Quote[]>> {
    return {
      success: true,
      data: this.quotes,
    };
  }

  async getQuotesByCustomer(customerId: string): Promise<ApiResponse<Quote[]>> {
    const filtered = this.quotes.filter(q => q.customerId === customerId);
    return {
      success: true,
      data: filtered,
    };
  }
}
