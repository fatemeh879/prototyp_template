<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <Mail class="w-5 h-5" />
          {{ mode === 'calendar' ? 'Schedule Meeting & Send Email' : 'Compose Email' }}
        </DialogTitle>
        <DialogDescription>
          {{
            mode === 'calendar'
              ? 'Create a calendar event and send an email invitation for this task.'
              : 'Compose and send an email for this task.'
          }}
        </DialogDescription>

        <!-- Authentication Status -->
        <div
          class="mt-4 p-3 rounded-lg border"
          :class="
            isAuthenticated ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
          "
        >
          <div v-if="isAuthenticated && userAccount" class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-sm font-medium text-green-800">
                Signed in as {{ userAccount.name }}
              </span>
            </div>
            <Button variant="outline" size="sm" @click="handleSignOut">Sign Out</Button>
          </div>

          <div v-else class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span class="text-sm font-medium text-yellow-800">
                Sign in to Microsoft to send emails
              </span>
            </div>
            <Button variant="outline" size="sm" :disabled="sending" @click="handleSignIn">
              {{ sending ? 'Signing in...' : 'Sign In' }}
            </Button>
          </div>
        </div>
      </DialogHeader>

      <div class="space-y-6">
        <!-- Template Selection -->
        <div class="space-y-2">
          <label class="text-form-label">Email Template</label>
          <Select v-model="selectedTemplateId" @update:model-value="handleTemplateChange">
            <SelectTrigger>
              <SelectValue placeholder="Choose a template (optional)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No template</SelectItem>
              <SelectItem
                v-for="template in availableTemplates"
                :key="template.id"
                :value="template.id"
              >
                {{ template.name }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Email Form -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Recipients -->
          <div class="space-y-2">
            <label class="text-form-label">To *</label>
            <Input
              v-model="emailData.to"
              placeholder="recipient@example.com"
              :class="{ 'border-red-500': errors.to }"
            />
            <p v-if="errors.to" class="text-xs text-red-600">{{ errors.to }}</p>
          </div>

          <!-- CC -->
          <div class="space-y-2">
            <label class="text-form-label">CC</label>
            <Input v-model="emailData.cc" placeholder="cc@example.com (optional)" />
          </div>
        </div>

        <!-- Subject -->
        <div class="space-y-2">
          <label class="text-form-label">Subject *</label>
          <Input
            v-model="emailData.subject"
            placeholder="Email subject"
            :class="{ 'border-red-500': errors.subject }"
          />
          <p v-if="errors.subject" class="text-xs text-red-600">{{ errors.subject }}</p>
        </div>

        <!-- Priority -->
        <div class="space-y-2">
          <label class="text-form-label">Priority</label>
          <Select v-model="emailData.priority">
            <SelectTrigger class="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Email Provider -->
        <div class="space-y-2">
          <label class="text-form-label">Email Service</label>
          <Select v-model="emailProvider">
            <SelectTrigger class="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sendgrid">SendGrid</SelectItem>
              <SelectItem value="azure">Azure Communication Services</SelectItem>
              <SelectItem value="outlook">Microsoft Outlook</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <!-- Calendar Event Section (for meetings/calls) -->
        <div v-if="mode === 'calendar'" class="border rounded-lg p-4 space-y-4">
          <h3 class="text-heading-sm font-medium flex items-center gap-2">
            <Calendar class="w-4 h-4" />
            Meeting Details
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-form-label">Start Date & Time *</label>
              <Input
                v-model="calendarData.startDateTime"
                type="datetime-local"
                :class="{ 'border-red-500': errors.startDateTime }"
              />
              <p v-if="errors.startDateTime" class="text-xs text-red-600">
                {{ errors.startDateTime }}
              </p>
            </div>

            <div class="space-y-2">
              <label class="text-form-label">End Date & Time *</label>
              <Input
                v-model="calendarData.endDateTime"
                type="datetime-local"
                :class="{ 'border-red-500': errors.endDateTime }"
              />
              <p v-if="errors.endDateTime" class="text-xs text-red-600">{{ errors.endDateTime }}</p>
            </div>
          </div>

          <div class="space-y-2">
            <label class="text-form-label">Location</label>
            <Input v-model="calendarData.location" placeholder="Meeting location or 'Online'" />
          </div>

          <div class="flex items-center space-x-2">
            <input
              id="online-meeting"
              v-model="calendarData.isOnlineMeeting"
              type="checkbox"
              class="rounded border-gray-300"
            />
            <label for="online-meeting" class="text-form-label">Create Teams meeting</label>
          </div>

          <!-- Quick Time Suggestions -->
          <div class="space-y-2">
            <label class="text-form-label">Quick Suggestions</label>
            <div class="flex flex-wrap gap-2">
              <Button
                v-for="suggestion in timeSuggestions"
                :key="suggestion.label"
                variant="outline"
                size="sm"
                @click="applySuggestion(suggestion)"
              >
                {{ suggestion.label }}
              </Button>
            </div>
          </div>
        </div>

        <!-- Email Body -->
        <div class="space-y-2">
          <label class="text-form-label">Message *</label>
          <Textarea
            v-model="emailData.body"
            placeholder="Type your message here..."
            rows="8"
            :class="{ 'border-red-500': errors.body }"
          />
          <p v-if="errors.body" class="text-xs text-red-600">{{ errors.body }}</p>
        </div>

        <!-- Template Variables (if template selected) -->
        <div
          v-if="selectedTemplate && templateVariables.length > 0"
          class="border rounded-lg p-4 space-y-4"
        >
          <h3 class="text-heading-sm font-medium">Template Variables</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="variable in templateVariables" :key="variable.key" class="space-y-1">
              <label class="text-xs text-muted-foreground">{{ variable.description }}</label>
              <Input
                v-model="customVariables[variable.key]"
                :placeholder="variable.key"
                @input="updateEmailContent"
              />
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-between pt-4 border-t">
          <div class="flex items-center gap-2">
            <Button variant="outline" size="sm" :disabled="sending" @click="saveDraft">
              <Save class="w-4 h-4 mr-1" />
              Save Draft
            </Button>
            <Button variant="outline" size="sm" @click="previewEmail">
              <Eye class="w-4 h-4 mr-1" />
              Preview
            </Button>
          </div>

          <div class="flex items-center gap-2">
            <Button variant="outline" :disabled="sending" @click="closeModal">Cancel</Button>
            <Button :disabled="sending || !isValid" :loading="sending" @click="sendEmail">
              <Send class="w-4 h-4 mr-1" />
              {{ mode === 'calendar' ? 'Send Email & Create Meeting' : 'Send Email' }}
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { Calendar, Eye, Mail, Save, Send } from 'lucide-vue-next';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/ui/dialog';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { useToast } from '@/composables/useToast';
import { emailService } from '@/services/emailService';
import { azureEmailService } from '@/services/azureEmailService';
import { sendGridProxyService } from '@/services/sendGridProxyService';
import { sendGridProductionService } from '@/services/sendGridProductionService';
import { calendarService } from '@/services/calendarService';
import { authService } from '@/services/authService';
import { emailTemplateService } from '@/services/emailTemplateService';
import type { Customer, Project, Task } from '@/types/domain/entities';
import type { EmailTemplate, TemplateVariable } from '@/types/email';

interface Props {
  open: boolean;
  task: Task | null;
  project?: Project;
  customer?: Customer;
  mode?: 'email' | 'calendar';
}

interface Emits {
  (e: 'update:open', value: boolean): void;
  (e: 'sent', success: boolean): void;
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'email',
});

const emit = defineEmits<Emits>();

const { success: toastSuccess, error: toastError } = useToast();

// Reactive state
const isOpen = computed({
  get: () => props.open,
  set: value => emit('update:open', value),
});

const selectedTemplateId = ref('');
const selectedTemplate = ref<EmailTemplate | null>(null);
const templateVariables = ref<TemplateVariable[]>([]);
const customVariables = ref<Record<string, string>>({});
const sending = ref(false);
const isAuthenticated = ref(false);
const userAccount = ref<{ username: string; name: string } | null>(null);
const errors = ref<Record<string, string>>({});

// Email data
const emailData = ref({
  to: '',
  cc: '',
  subject: '',
  body: '',
  priority: 'normal' as 'low' | 'normal' | 'high',
});

// Email provider selection
const emailProvider = ref<'outlook' | 'azure' | 'sendgrid'>('sendgrid'); // Default to SendGrid

// Calendar data
const calendarData = ref({
  startDateTime: '',
  endDateTime: '',
  location: '',
  isOnlineMeeting: false,
});

// Available templates based on task type
const availableTemplates = computed(() => {
  if (!props.task) {
    return emailTemplateService.getTemplatesByTaskType('email');
  }
  return emailTemplateService.getTemplatesByTaskType(props.task.taskType);
});

// Time suggestions for calendar
const timeSuggestions = computed(() => {
  if (!props.task) {
    return calendarService.getSuggestedMeetingTimes(null);
  }
  return calendarService.getSuggestedMeetingTimes(props.task);
});

// Validation
const isValid = computed(() => {
  return (
    emailData.value.to.trim() !== '' &&
    emailData.value.subject.trim() !== '' &&
    emailData.value.body.trim() !== '' &&
    (props.mode !== 'calendar' ||
      (calendarData.value.startDateTime !== '' && calendarData.value.endDateTime !== ''))
  );
});

// Initialize component
onMounted(() => {
  initializeEmailData();
  if (props.mode === 'calendar') {
    initializeCalendarData();
  }
});

// Watch for task changes
watch(
  () => props.task,
  () => {
    initializeEmailData();
    if (props.mode === 'calendar') {
      initializeCalendarData();
    }
  },
  { deep: true }
);

// Methods
const initializeEmailData = () => {
  // Pre-fill recipient if customer email is available
  if (props.customer?.email) {
    emailData.value.to = props.customer.email;
  }

  // Only initialize if task is available
  if (!props.task) {
    emailData.value.subject = 'Email';
    emailData.value.body = generateDefaultBody();
    return;
  }

  // Generate default subject
  const taskTypeLabels: Record<string, string> = {
    email: 'Follow-up',
    call: 'Call Summary',
    meeting: 'Meeting Request',
    task: 'Task Update',
    note: 'Note',
  };

  const typeLabel = taskTypeLabels[props.task.taskType] || 'Task';
  emailData.value.subject = `${typeLabel}: ${props.task.taskName}`;

  // Generate default body
  emailData.value.body = generateDefaultBody();
};

const initializeCalendarData = () => {
  const suggestions = timeSuggestions.value;
  if (suggestions.length > 0) {
    const firstSuggestion = suggestions[0];
    calendarData.value.startDateTime = calendarService.formatDateForInput(firstSuggestion.start);
    calendarData.value.endDateTime = calendarService.formatDateForInput(firstSuggestion.end);
  }

  if (props.task && (props.task.taskType === 'call' || props.task.taskType === 'meeting')) {
    calendarData.value.isOnlineMeeting = true;
    calendarData.value.location = 'Online';
  }
};

const generateDefaultBody = (): string => {
  const customerName = props.customer?.customerName || 'there';
  const projectName = props.project?.projectName || '';

  let body = `Hi ${customerName},\n\n`;

  // Handle case when task is null
  if (!props.task) {
    body += 'I hope this email finds you well.';
    if (projectName) body += ` I wanted to follow up regarding project ${projectName}.`;
    body += '\n\n';
  } else {
    const { taskName } = props.task;

    if (props.task.taskType === 'email') {
      body += `I hope this email finds you well. I wanted to follow up on ${taskName}`;
      if (projectName) body += ` for project ${projectName}`;
      body += '.\n\n';
    } else if (props.task.taskType === 'meeting') {
      body += `I would like to schedule a meeting to discuss ${taskName}`;
      if (projectName) body += ` for project ${projectName}`;
      body += '.\n\n';
    } else if (props.task.taskType === 'call') {
      body += `Thank you for taking the time to speak with me regarding ${taskName}`;
      if (projectName) body += ` for project ${projectName}`;
      body += '.\n\n';
    }

    if (props.task.description) {
      body += `${props.task.description}\n\n`;
    }
  }

  body += 'Please let me know if you have any questions.\n\n';
  body += 'Best regards,\n[Your Name]';

  return body;
};

const handleTemplateChange = (templateId: string) => {
  if (!templateId || templateId === 'none') {
    selectedTemplate.value = null;
    templateVariables.value = [];
    return;
  }

  selectedTemplate.value = emailTemplateService.getTemplate(templateId);
  if (selectedTemplate.value) {
    templateVariables.value = emailTemplateService.getTemplateVariables(templateId);

    // Initialize custom variables with generated values
    customVariables.value = emailTemplateService.generateVariables(
      props.task,
      props.project,
      props.customer
    );

    updateEmailContent();
  }
};

const updateEmailContent = () => {
  if (!selectedTemplate.value) return;

  const generated = emailTemplateService.generateEmailFromTemplate(
    selectedTemplate.value.id,
    props.task,
    props.project,
    props.customer,
    customVariables.value
  );

  if (generated) {
    emailData.value.subject = generated.subject;
    emailData.value.body = generated.body;
  }
};

const applySuggestion = (suggestion: { start: Date; end: Date; label: string }) => {
  calendarData.value.startDateTime = calendarService.formatDateForInput(suggestion.start);
  calendarData.value.endDateTime = calendarService.formatDateForInput(suggestion.end);
};

const validateForm = (): boolean => {
  errors.value = {};

  if (!emailData.value.to.trim()) {
    errors.value.to = 'Recipient email is required';
  } else {
    const { invalid } = emailService.validateEmailAddresses([emailData.value.to]);
    if (invalid.length > 0) {
      errors.value.to = 'Please enter a valid email address';
    }
  }

  if (!emailData.value.subject.trim()) {
    errors.value.subject = 'Subject is required';
  }

  if (!emailData.value.body.trim()) {
    errors.value.body = 'Message is required';
  }

  if (props.mode === 'calendar') {
    if (!calendarData.value.startDateTime) {
      errors.value.startDateTime = 'Start date and time is required';
    }

    if (!calendarData.value.endDateTime) {
      errors.value.endDateTime = 'End date and time is required';
    }

    if (calendarData.value.startDateTime && calendarData.value.endDateTime) {
      const start = new Date(calendarData.value.startDateTime);
      const end = new Date(calendarData.value.endDateTime);
      if (end <= start) {
        errors.value.endDateTime = 'End time must be after start time';
      }
    }
  }

  return Object.keys(errors.value).length === 0;
};

const sendEmail = async () => {
  if (!validateForm()) return;

  sending.value = true;

  try {
    // Prepare email data
    const emailPayload = {
      to: emailData.value.to.split(',').map(email => email.trim()),
      cc: emailData.value.cc ? emailData.value.cc.split(',').map(email => email.trim()) : [],
      subject: emailData.value.subject,
      body: emailData.value.body,
      priority: emailData.value.priority,
      isHtml: false,
    };

    // Choose email service based on provider selection
    let service;
    switch (emailProvider.value) {
      case 'sendgrid':
        service = sendGridProductionService;
        break;
      case 'azure':
        service = azureEmailService;
        break;
      default:
        service = emailService; // Outlook
    }

    // Send email
    const emailResult = await service.sendEmail(emailPayload);

    if (!emailResult.success) {
      throw new Error(emailResult.error || 'Failed to send email');
    }

    // Create calendar event if in calendar mode
    if (props.mode === 'calendar') {
      const eventData = calendarService.generateEventFromTask(
        props.task,
        props.project,
        props.customer,
        {
          subject: emailData.value.subject,
          body: emailData.value.body,
          start: calendarService.parseDateFromInput(calendarData.value.startDateTime),
          end: calendarService.parseDateFromInput(calendarData.value.endDateTime),
          location: calendarData.value.location
            ? { displayName: calendarData.value.location }
            : undefined,
          isOnlineMeeting: calendarData.value.isOnlineMeeting,
          onlineMeetingProvider: calendarData.value.isOnlineMeeting
            ? 'teamsForBusiness'
            : undefined,
          attendees: emailPayload.to.map(email => ({
            emailAddress: { address: email },
            type: 'required' as const,
          })),
        }
      );

      const calendarResult = await calendarService.createEvent(eventData);

      if (!calendarResult.success) {
        toastError(
          `Email sent successfully, but failed to create calendar event: ${calendarResult.error}`
        );
      } else {
        toastSuccess('Email sent and calendar event created successfully!');
      }
    } else {
      const providerName =
        emailProvider.value === 'sendgrid'
          ? 'SendGrid'
          : emailProvider.value === 'azure'
            ? 'Azure Communication Services'
            : 'Microsoft Outlook';
      toastSuccess(`Email sent successfully via ${providerName}!`);
    }

    emit('sent', true);
    closeModal();
  } catch (error) {
    console.error('Error sending email:', error);
    toastError(error instanceof Error ? error.message : 'Failed to send email');
    emit('sent', false);
  } finally {
    sending.value = false;
  }
};

const saveDraft = async () => {
  if (!validateForm()) return;

  try {
    const emailPayload = {
      to: emailData.value.to.split(',').map(email => email.trim()),
      cc: emailData.value.cc ? emailData.value.cc.split(',').map(email => email.trim()) : [],
      subject: emailData.value.subject,
      body: emailData.value.body,
      priority: emailData.value.priority,
      isHtml: false,
    };

    const result = await emailService.createDraft(emailPayload);

    if (result.success) {
      toastSuccess('Draft saved successfully!');
    } else {
      throw new Error(result.error || 'Failed to save draft');
    }
  } catch (error) {
    console.error('Error saving draft:', error);
    toastError(error instanceof Error ? error.message : 'Failed to save draft');
  }
};

const previewEmail = () => {
  // Open a new window with email preview
  const previewWindow = window.open('', '_blank', 'width=600,height=800');
  if (previewWindow) {
    previewWindow.document.write(`
      <html>
        <head>
          <title>Email Preview</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { border-bottom: 1px solid #ccc; padding-bottom: 10px; margin-bottom: 20px; }
            .field { margin-bottom: 10px; }
            .label { font-weight: bold; }
            .body { white-space: pre-wrap; border: 1px solid #ccc; padding: 15px; background: #f9f9f9; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>Email Preview</h2>
          </div>
          <div class="field">
            <span class="label">To:</span> ${emailData.value.to}
          </div>
          ${emailData.value.cc ? `<div class="field"><span class="label">CC:</span> ${emailData.value.cc}</div>` : ''}
          <div class="field">
            <span class="label">Subject:</span> ${emailData.value.subject}
          </div>
          <div class="field">
            <span class="label">Priority:</span> ${emailData.value.priority}
          </div>
          <div class="field">
            <span class="label">Message:</span>
            <div class="body">${emailData.value.body}</div>
          </div>
        </body>
      </html>
    `);
  }
};

// Check authentication status
const checkAuthenticationStatus = async () => {
  try {
    await authService.initialize();
    isAuthenticated.value = authService.getIsAuthenticated();
    userAccount.value = authService.getCurrentAccount();
  } catch (error) {
    console.error('Failed to initialize auth service:', error);
    isAuthenticated.value = false;
    userAccount.value = null;
  }
};

// Handle sign-in
const handleSignIn = async () => {
  try {
    sending.value = true;
    const result = await authService.signIn();
    isAuthenticated.value = true;
    userAccount.value = result.account;
    toastSuccess('Successfully signed in to Microsoft account!');
  } catch (error) {
    console.error('Sign-in failed:', error);
    toastError('Failed to sign in. Please try again.');
  } finally {
    sending.value = false;
  }
};

// Handle sign-out
const handleSignOut = async () => {
  try {
    await authService.signOut();
    isAuthenticated.value = false;
    userAccount.value = null;
    toastSuccess('Signed out successfully');
  } catch (error) {
    console.error('Sign-out failed:', error);
  }
};

const closeModal = () => {
  isOpen.value = false;
  // Reset form
  selectedTemplateId.value = '';
  selectedTemplate.value = null;
  templateVariables.value = [];
  customVariables.value = {};
  errors.value = {};
  initializeEmailData();
  if (props.mode === 'calendar') {
    initializeCalendarData();
  }
};

// Initialize when modal opens
watch(
  () => props.open,
  isOpen => {
    if (isOpen) {
      checkAuthenticationStatus();
      initializeEmailData();
      if (props.mode === 'calendar') {
        initializeCalendarData();
      }
    }
  }
);
</script>
