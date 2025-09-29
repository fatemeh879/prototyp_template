import { ref, type Ref } from 'vue';
import {
  ActivityServiceFactory,
  type ActivityServiceInterface,
} from '@/api/services/activity-service-factory';
import type {
  Activity,
  CreateActivityRequest,
  Customer,
  KanbanData,
  Quote,
  UpdateActivityRequest,
} from '@/types/domain';

export function useActivityService() {
  const service: Ref<ActivityServiceInterface | null> = ref(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Initialize service
  const initService = async (useMock: boolean = true) => {
    try {
      loading.value = true;
      service.value = await ActivityServiceFactory.createService(useMock);
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to initialize service';
    } finally {
      loading.value = false;
    }
  };

  // Activity operations
  const getActivities = async (params?: any) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.getAll(params);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get activities';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getActivity = async (id: string) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.getById(id);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get activity';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createActivity = async (data: CreateActivityRequest) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.create(data);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to create activity';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateActivity = async (id: string, data: UpdateActivityRequest) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.update(id, data);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update activity';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteActivity = async (id: string) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.delete(id);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to delete activity';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateActivityStatus = async (activityId: string, status: string) => {
    if (!service.value) await initService();

    try {
      error.value = null;
      const response = await service.value!.updateStatus(activityId, status);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update activity status';
      throw err;
    }
  };

  const getKanbanData = async (params?: { ownerUserId?: string; search?: string }) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.getKanbanData(params);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get kanban data';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getTaskList = async (params: {
    period: 'today' | 'week';
    ownerUserId?: string;
    all?: boolean;
  }) => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.getTaskList(params);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get task list';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Customer operations
  const getCustomers = async (pageIndex: number = 0) => {
    const url = `https://salesorder.visma.net/api/v3/Customers?pageSize=100&pageIndex=${pageIndex}`;
    const accessToken = localStorage.getItem('visma_token');
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();
    return data.value;

    // debugger;
    // if (!service.value) await initService();

    // try {
    //   loading.value = true;
    //   error.value = null;
    //   const response = await service.value!.getCustomers();
    //   return response;
    // } catch (err) {
    //   error.value = err instanceof Error ? err.message : 'Failed to get customers';
    //   throw err;
    // } finally {
    //   loading.value = false;
    // }
  };

  // Quote operations
  const getQuotes = async () => {
    if (!service.value) await initService();

    try {
      loading.value = true;
      error.value = null;
      const response = await service.value!.getQuotes();
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get quotes';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getQuotesByCustomer = async (customerId: string) => {
    if (!service.value) await initService();

    try {
      error.value = null;
      const response = await service.value!.getQuotesByCustomer(customerId);
      return response;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to get quotes for customer';
      throw err;
    }
  };

  return {
    // State
    loading,
    error,

    // Service management
    initService,

    // Activity operations
    getActivities,
    getActivity,
    createActivity,
    updateActivity,
    deleteActivity,
    updateActivityStatus,
    getKanbanData,
    getTaskList,

    // Customer operations
    getCustomers,

    // Quote operations
    getQuotes,
    getQuotesByCustomer,
  };
}
