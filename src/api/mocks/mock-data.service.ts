import type { ApiResponse, RelationalParams } from '@/types/api';
import type { DetailedPermissionGroup, User } from '@/types/domain';
import { isMockTestWindow, type MockTestWindow } from '@/types/system';

// Import JSON data
import usersData from '@/assets/data/users.json';
import permissionGroupsData from '@/assets/data/permissionGroups.json';

// Type definitions for the JSON data
type MockUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  permissionID: number;
};

type MockPermissionGroup = {
  id: number;
  name: string;
  administreraInloggningskonton: boolean;
  hanteraAnvandare: boolean;
  laddaUppOchRedigera: boolean;
  visaOchLaddaNer: boolean;
  lasaPubliceradeNyheter: boolean;
  publiceranyheter: boolean;
  administreraKategorier: boolean;
  redigeraVerksamheter: boolean;
  skapaVerksamheter: boolean;
};

// Type the imported data
const typedUsersData = usersData as MockUser[];
const typedPermissionGroupsData = permissionGroupsData as MockPermissionGroup[];

// Mock service configuration constants
const MOCK_CONFIG = {
  NETWORK_DELAY_MS: 300,
  ERROR_PROBABILITY: 0.00005, // 0.005% chance of network errors
} as const;

export class MockDataService {
  private delay = MOCK_CONFIG.NETWORK_DELAY_MS; // Simulate network delay

  private async simulateNetworkDelay(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, this.delay));
  }

  private async mockRequest<T>(data: T): Promise<ApiResponse<T>> {
    await this.simulateNetworkDelay();

    // Check for test-injected network failures with proper typing
    if (typeof window !== 'undefined' && isMockTestWindow(window)) {
      const mockWindow = window as MockTestWindow;
      if (mockWindow.__MOCK_FORCE_NETWORK_ERROR__) {
        throw new Error('Network request failed');
      }
    }

    // Simulate occasional network errors
    if (Math.random() < MOCK_CONFIG.ERROR_PROBABILITY) {
      return {
        data: null as T,
        success: false,
        error: {
          message: 'Simulated network error',
          code: 'NETWORK_ERROR',
        },
      };
    }

    return {
      data,
      success: true,
      message: 'Request successful',
    };
  }

  // Shared permission mapping function
  private getPermissionRole(permissionID: number): string {
    const group = typedPermissionGroupsData.find(pg => pg.id === permissionID);
    if (!group) return 'Handläggare';

    // Map permission group names to expected role names for the router
    const roleMapping: { [key: string]: string } = {
      Administratör: 'Administratör',
      'Full tillgång till dokument': 'Enhetsansvarig',
      'Tillgång till dokument': 'Handläggare',
      Versamhetsanvändare: 'Handläggare',
    };

    return roleMapping[group.name] ?? 'Handläggare';
  }

  // Users
  async getUsers(params?: RelationalParams): Promise<ApiResponse<User[]>> {
    const users = typedUsersData;

    if (!params?.include || params.include.length === 0) {
      return this.mockRequest(users);
    }

    const enhancedUsers: User[] = users.map(user => {
      const enhanced: User = { ...user };

      if (params.include?.includes('permissionGroup')) {
        const permissionGroupRaw = typedPermissionGroupsData.find(
          pg => pg.id === user.permissionID
        );
        if (permissionGroupRaw) {
          enhanced.permissionGroup = permissionGroupRaw as DetailedPermissionGroup;
        }
      }

      return enhanced;
    });

    return this.mockRequest(enhancedUsers);
  }

  async getUser(id: string, params?: RelationalParams): Promise<ApiResponse<User | null>> {
    const user = typedUsersData.find(u => u.id === parseInt(id));
    if (!user) {
      return this.mockRequest(null);
    }

    if (!params?.include || params.include.length === 0) {
      return this.mockRequest(user);
    }

    const enhanced: User = { ...user };

    if (params.include?.includes('permissionGroup')) {
      const permissionGroupRaw = typedPermissionGroupsData.find(pg => pg.id === user.permissionID);
      if (permissionGroupRaw) {
        enhanced.permissionGroup = permissionGroupRaw as DetailedPermissionGroup;
      }
    }

    return this.mockRequest(enhanced);
  }

  async createUser(user: Partial<MockUser>): Promise<ApiResponse<MockUser>> {
    const newUser: MockUser = {
      ...user,
      id: Math.max(...typedUsersData.map(u => u.id)) + 1,
    } as MockUser;

    return this.mockRequest(newUser);
  }

  async updateUser(id: string, user: Partial<MockUser>): Promise<ApiResponse<MockUser>> {
    const existingUserIndex = typedUsersData.findIndex(u => u.id === parseInt(id));
    if (existingUserIndex === -1) {
      return {
        data: null as unknown as MockUser,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    const existingUser = typedUsersData[existingUserIndex];
    if (!existingUser) {
      return {
        data: null as unknown as MockUser,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    const updatedUser: MockUser = {
      ...existingUser,
      ...user,
      // Ensure required fields are not undefined
      name: user.name ?? existingUser.name,
      email: user.email ?? existingUser.email,
      permissionID: user.permissionID ?? existingUser.permissionID,
    } as MockUser;

    // Actually update the data in the mock data array
    typedUsersData[existingUserIndex] = updatedUser;

    return this.mockRequest(updatedUser);
  }

  async deleteUser(id: string): Promise<ApiResponse<boolean>> {
    const exists = typedUsersData.some(u => u.id === parseInt(id));
    if (!exists) {
      return {
        data: false,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    return this.mockRequest(true);
  }

  async updateUserPassword(id: string, newPassword: string): Promise<ApiResponse<boolean>> {
    const existingUserIndex = typedUsersData.findIndex(u => u.id === parseInt(id));
    if (existingUserIndex === -1) {
      return {
        data: false,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    const existingUser = typedUsersData[existingUserIndex];
    if (!existingUser) {
      return {
        data: false,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    // Update the password in the mock data array
    existingUser.password = newPassword;

    return this.mockRequest(true);
  }

  // PermissionGroups
  async getPermissionGroups(): Promise<ApiResponse<MockPermissionGroup[]>> {
    return this.mockRequest(typedPermissionGroupsData);
  }

  async getPermissionGroup(id: string): Promise<ApiResponse<MockPermissionGroup | null>> {
    const group = typedPermissionGroupsData.find(g => g.id === parseInt(id));
    return this.mockRequest(group ?? null);
  }

  async createPermissionGroup(
    data: Partial<MockPermissionGroup>
  ): Promise<ApiResponse<MockPermissionGroup>> {
    const newGroup: MockPermissionGroup = {
      ...data,
      id: Math.max(...typedPermissionGroupsData.map(g => g.id)) + 1,
    } as MockPermissionGroup;

    return this.mockRequest(newGroup);
  }

  async updatePermissionGroup(
    id: string,
    data: Partial<MockPermissionGroup>
  ): Promise<ApiResponse<MockPermissionGroup>> {
    const existingGroup = typedPermissionGroupsData.find(g => g.id === parseInt(id));
    if (!existingGroup) {
      return {
        data: null as unknown as MockPermissionGroup,
        success: false,
        error: {
          message: 'Permission group not found',
          code: 'NOT_FOUND',
        },
      };
    }

    const updatedGroup: MockPermissionGroup = { ...existingGroup, ...data } as MockPermissionGroup;
    return this.mockRequest(updatedGroup);
  }

  async deletePermissionGroup(id: string): Promise<ApiResponse<boolean>> {
    const exists = typedPermissionGroupsData.some(g => g.id === parseInt(id));
    if (!exists) {
      return {
        data: false,
        success: false,
        error: {
          message: 'Permission group not found',
          code: 'NOT_FOUND',
        },
      };
    }

    return this.mockRequest(true);
  }

  // Authentication
  async login(
    email: string,
    password: string
  ): Promise<
    ApiResponse<{
      user: {
        id: number;
        name: string;
        email: string;
        role: string;
        permissionGroup?: DetailedPermissionGroup;
      };
      token?: string;
    } | null>
  > {
    // Find user in the JSON data
    const user = typedUsersData.find(u => u.email === email && u.password === password);

    if (!user) {
      return {
        data: null,
        success: false,
        error: {
          message: 'Felaktigt användarnamn eller lösenord',
          code: 'UNAUTHORIZED',
        },
      };
    }

    // Get permission group for the user
    const permissionGroup = typedPermissionGroupsData.find(pg => pg.id === user.permissionID);

    const authUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: this.getPermissionRole(user.permissionID),
      permissionGroup,
    };

    return this.mockRequest({
      user: authUser,
      token: `mock-token-${user.id}-${Date.now()}`, // Mock JWT token
    });
  }

  async logout(): Promise<ApiResponse<boolean>> {
    // In a real API, this would invalidate the token
    return this.mockRequest(true);
  }

  async getCurrentUser(token: string = ''): Promise<
    ApiResponse<{
      id: number;
      name: string;
      email: string;
      role: string;
      permissionGroup?: DetailedPermissionGroup;
    } | null>
  > {
    // In a real API, this would validate the token and return user info
    // For mock, we'll just return null if no valid token format
    if (!token.startsWith('mock-token-')) {
      return {
        data: null,
        success: false,
        error: {
          message: 'Invalid or expired token',
          code: 'UNAUTHORIZED',
        },
      };
    }

    // Extract user ID from mock token
    const tokenParts = token.split('-');
    const userId = parseInt(tokenParts[2] ?? '0');

    const user = typedUsersData.find(u => u.id === userId);
    if (!user) {
      return {
        data: null,
        success: false,
        error: {
          message: 'User not found',
          code: 'NOT_FOUND',
        },
      };
    }

    // Get permission group for the user
    const permissionGroup = typedPermissionGroupsData.find(pg => pg.id === user.permissionID);

    const authUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: this.getPermissionRole(user.permissionID),
      permissionGroup,
    };

    return this.mockRequest(authUser);
  }

  // Get default user for development
  async getDefaultUser(): Promise<
    ApiResponse<{
      id: number;
      name: string;
      email: string;
      role: string;
      permissionGroup?: DetailedPermissionGroup;
    } | null>
  > {
    const user = typedUsersData.find(u => u.id === 1); // Lars Thomas
    if (!user) {
      return {
        data: null,
        success: false,
        error: {
          message: 'Default user not found',
          code: 'NOT_FOUND',
        },
      };
    }

    // Get permission group for the user
    const permissionGroup = typedPermissionGroupsData.find(pg => pg.id === user.permissionID);

    const authUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: this.getPermissionRole(user.permissionID),
      permissionGroup,
    };

    return this.mockRequest(authUser);
  }

  async getDemoUsers(): Promise<
    ApiResponse<
      Array<{
        id: number;
        name: string;
        email: string;
        role: string;
        type: 'admin' | 'manager' | 'user';
      }>
    >
  > {
    // Use shared permission mapping

    // Get user type based on role
    const getUserType = (permissionID: number): 'admin' | 'manager' | 'user' => {
      switch (permissionID) {
        case 1:
        case 2:
          return 'admin';
        case 4:
          return 'manager';
        default:
          return 'user';
      }
    };

    // Map users to demo format
    const demoUsers = typedUsersData.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: this.getPermissionRole(user.permissionID),
      type: getUserType(user.permissionID),
    }));

    return this.mockRequest(demoUsers);
  }
}
