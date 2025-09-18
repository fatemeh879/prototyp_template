export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface Theme {
  name: string;
  displayName: string;
  colors: Record<string, string>;
}

export interface ColorDefinition {
  key: string;
  label: string;
  description: string;
  category: 'brand' | 'layout' | 'content' | 'status';
}

export interface Question {
  id: string;
  text: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'textarea' | 'date' | 'checkbox';
  options?: string[];
  required: boolean;
  order: number;
}

/**
 * Extended Window interface for test environment mock flags
 * @since 1.0.0
 */
export interface MockTestWindow extends Window {
  __MOCK_FORCE_NETWORK_ERROR__?: boolean;
}

/**
 * Type guard to check if window has mock testing capabilities
 * @param window - The window object to check
 * @returns True if window has mock testing flags
 */
export function isMockTestWindow(window: Window): window is MockTestWindow {
  return '__MOCK_FORCE_NETWORK_ERROR__' in window;
}
