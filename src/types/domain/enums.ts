// Enum definitions

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  VIEWER = 'viewer',
}

// Customer Activity & Delivery Tracking Enums

export enum ActivityType {
  EMAIL = 'email',
  CALL = 'call',
  MEETING = 'meeting',
  NOTE = 'note',
  TASK = 'task',
}

export enum ActivityStatus {
  INQUIRY = 'inquiry',
  QUOTE = 'quote',
  DELIVERY = 'delivery',
  COMPLETED = 'completed',
}

// Helper type for activity status transitions
export type ActivityStatusTransition = {
  from: ActivityStatus;
  to: ActivityStatus;
};

// Valid status transitions for Kanban workflow
export const VALID_STATUS_TRANSITIONS: ActivityStatusTransition[] = [
  { from: ActivityStatus.INQUIRY, to: ActivityStatus.QUOTE },
  { from: ActivityStatus.QUOTE, to: ActivityStatus.DELIVERY },
  { from: ActivityStatus.DELIVERY, to: ActivityStatus.COMPLETED },
  // Allow moving backwards for corrections
  { from: ActivityStatus.QUOTE, to: ActivityStatus.INQUIRY },
  { from: ActivityStatus.DELIVERY, to: ActivityStatus.QUOTE },
  { from: ActivityStatus.COMPLETED, to: ActivityStatus.DELIVERY },
];
