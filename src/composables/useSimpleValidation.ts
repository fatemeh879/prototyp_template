import { ref, type Ref } from 'vue';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationRules {
  [key: string]: Array<(value: any) => string | true>;
}

export interface UseSimpleValidationReturn {
  errors: Ref<ValidationError[]>;
  isValid: Ref<boolean>;
  validate: (data: Record<string, any>) => boolean;
  validateField: (field: string, value: any) => boolean;
  clearErrors: () => void;
  clearFieldError: (field: string) => void;
  getFieldError: (field: string) => string | undefined;
  hasFieldError: (field: string) => boolean;
}

export function useSimpleValidation(rules: ValidationRules): UseSimpleValidationReturn {
  const errors = ref<ValidationError[]>([]);
  const isValid = ref(true);

  const clearErrors = () => {
    errors.value = [];
    isValid.value = true;
  };

  const clearFieldError = (field: string) => {
    errors.value = errors.value.filter(error => error.field !== field);
    isValid.value = errors.value.length === 0;
  };

  const getFieldError = (field: string): string | undefined => {
    const error = errors.value.find(error => error.field === field);
    return error?.message;
  };

  const hasFieldError = (field: string): boolean => {
    return errors.value.some(error => error.field === field);
  };

  const addFieldError = (field: string, message: string) => {
    // Remove existing error for this field
    clearFieldError(field);
    // Add new error
    errors.value.push({ field, message });
    isValid.value = false;
  };

  const validateField = (field: string, value: any): boolean => {
    const fieldRules = rules[field];
    if (!fieldRules) return true;

    for (const rule of fieldRules) {
      const result = rule(value);
      if (result !== true) {
        addFieldError(field, result);
        return false;
      }
    }

    clearFieldError(field);
    return true;
  };

  const validate = (data: Record<string, any>): boolean => {
    clearErrors();

    for (const [field, value] of Object.entries(data)) {
      validateField(field, value);
    }

    return isValid.value;
  };

  return {
    errors,
    isValid,
    validate,
    validateField,
    clearErrors,
    clearFieldError,
    getFieldError,
    hasFieldError,
  };
}

// Common validation rules
export const validationRules = {
  required:
    (message = 'This field is required') =>
    (value: any) => {
      if (value === null || value === undefined || value === '') {
        return message;
      }
      return true;
    },

  minLength: (min: number, message?: string) => (value: string) => {
    if (value && value.length < min) {
      return message || `Must be at least ${min} characters`;
    }
    return true;
  },

  maxLength: (max: number, message?: string) => (value: string) => {
    if (value && value.length > max) {
      return message || `Must be less than ${max} characters`;
    }
    return true;
  },

  pattern: (regex: RegExp, message: string) => (value: string) => {
    if (value && !regex.test(value)) {
      return message;
    }
    return true;
  },

  email:
    (message = 'Please enter a valid email') =>
    (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !emailRegex.test(value)) {
        return message;
      }
      return true;
    },

  date:
    (message = 'Please enter a valid date') =>
    (value: string) => {
      if (value && isNaN(new Date(value).getTime())) {
        return message;
      }
      return true;
    },

  dateAfter: (afterDate: Date | string, message?: string) => (value: string) => {
    if (value) {
      const date = new Date(value);
      const compareDate = typeof afterDate === 'string' ? new Date(afterDate) : afterDate;
      if (date <= compareDate) {
        return message || `Date must be after ${compareDate.toLocaleDateString()}`;
      }
    }
    return true;
  },

  dateBefore: (beforeDate: Date | string, message?: string) => (value: string) => {
    if (value) {
      const date = new Date(value);
      const compareDate = typeof beforeDate === 'string' ? new Date(beforeDate) : beforeDate;
      if (date >= compareDate) {
        return message || `Date must be before ${compareDate.toLocaleDateString()}`;
      }
    }
    return true;
  },
};

// Activity-specific validation rules
export const activityValidationRules: ValidationRules = {
  customerId: [
    validationRules.required('Please select a customer'),
    validationRules.pattern(/^CUST-\d+$/, 'Invalid customer ID format'),
  ],

  title: [
    validationRules.required('Title is required'),
    validationRules.minLength(3, 'Title must be at least 3 characters'),
    validationRules.maxLength(200, 'Title must be less than 200 characters'),
  ],

  description: [validationRules.maxLength(1000, 'Description must be less than 1000 characters')],

  date: [validationRules.required('Activity date is required'), validationRules.date()],

  followUpDate: [validationRules.date('Please enter a valid follow-up date')],

  activityType: [
    validationRules.required('Please select an activity type'),
    (value: string) => {
      const validTypes = ['email', 'call', 'meeting', 'note', 'task'];
      if (value && !validTypes.includes(value)) {
        return 'Please select a valid activity type';
      }
      return true;
    },
  ],

  status: [
    (value: string) => {
      const validStatuses = ['inquiry', 'quote', 'delivery', 'completed'];
      if (value && !validStatuses.includes(value)) {
        return 'Please select a valid status';
      }
      return true;
    },
  ],

  ownerUserId: [
    validationRules.required('Please select an owner'),
    validationRules.pattern(/^USER-\d+$/, 'Invalid owner ID format'),
  ],
};
