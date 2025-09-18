import { ActivityService } from './activity.service';
import { CustomerService } from './customer.service';
import { QuoteService } from './quote.service';
import { ActivityMockService } from './activity-mock.service';
import { type HttpClient } from '../client/http-client';

export interface ActivityServiceInterface {
  // Activity methods
  getAll(params?: any): Promise<any>;
  getById(id: string): Promise<any>;
  create(data: any): Promise<any>;
  update(id: string, data: any): Promise<any>;
  delete(id: string): Promise<any>;
  getKanbanData(params?: any): Promise<any>;
  getTaskList(params: any): Promise<any>;
  updateStatus(activityId: string, status: string): Promise<any>;

  // Customer methods
  getCustomers(): Promise<any>;

  // Quote methods
  getQuotes(): Promise<any>;
  getQuotesByCustomer(customerId: string): Promise<any>;
}

class ActivityServiceAdapter implements ActivityServiceInterface {
  constructor(
    private activityService: ActivityService,
    private customerService: CustomerService,
    private quoteService: QuoteService
  ) {}

  async getAll(params?: any) {
    return this.activityService.getActivitiesWithFilters(params || {});
  }

  async getById(id: string) {
    return this.activityService.getById(id);
  }

  async create(data: any) {
    return this.activityService.createActivity(data);
  }

  async update(id: string, data: any) {
    return this.activityService.updateActivity(id, data);
  }

  async delete(id: string) {
    return this.activityService.delete(id);
  }

  async getKanbanData(params?: any) {
    return this.activityService.getKanbanData(params);
  }

  async getTaskList(params: any) {
    return this.activityService.getTaskList(params);
  }

  async updateStatus(activityId: string, status: string) {
    return this.activityService.updateStatus(activityId, status as any);
  }

  async getCustomers() {
    return this.customerService.getCustomers();
  }

  async getQuotes() {
    return this.quoteService.getQuotes();
  }

  async getQuotesByCustomer(customerId: string) {
    return this.quoteService.getQuotesByCustomer(customerId);
  }
}

export class ActivityServiceFactory {
  private static mockService: ActivityMockService | null = null;
  private static realService: ActivityServiceAdapter | null = null;

  static async createMockService(): Promise<ActivityServiceInterface> {
    if (!this.mockService) {
      this.mockService = new ActivityMockService();
      await this.mockService.initialize();
    }
    return this.mockService;
  }

  static createRealService(httpClient: HttpClient): ActivityServiceInterface {
    if (!this.realService) {
      const activityService = new ActivityService(httpClient);
      const customerService = new CustomerService(httpClient);
      const quoteService = new QuoteService(httpClient);

      this.realService = new ActivityServiceAdapter(activityService, customerService, quoteService);
    }
    return this.realService;
  }

  static async createService(
    useMock: boolean = true,
    httpClient?: HttpClient
  ): Promise<ActivityServiceInterface> {
    if (useMock) {
      return this.createMockService();
    } else {
      if (!httpClient) {
        throw new Error('HttpClient is required for real service');
      }
      return this.createRealService(httpClient);
    }
  }
}
