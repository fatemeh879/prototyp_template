<template>
  <div class="bg-white rounded-lg border p-4">
    <h3 class="text-heading-sm font-semibold mb-4">📧 Email Integration Test</h3>

    <div class="space-y-4">
      <!-- SendGrid Status -->
      <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg border">
        <div class="flex items-center">
          <div class="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
          <div>
            <div class="text-sm font-medium">SendGrid Integration</div>
            <div class="text-xs text-muted-foreground">
              Ready to send emails (simulated for demo)
            </div>
          </div>
        </div>
        <Badge variant="default" class="bg-green-100 text-green-800 text-xs">Active</Badge>
      </div>

      <!-- Test Email Form -->
      <div class="space-y-3">
        <div>
          <label class="text-form-label">Test Email Address</label>
          <Input
            v-model="testEmail"
            type="email"
            placeholder="Enter your email address"
            class="mt-1"
          />
        </div>

        <div>
          <label class="text-form-label">Email Subject</label>
          <Input v-model="emailSubject" placeholder="Test Email from CRM System" class="mt-1" />
        </div>

        <div>
          <label class="text-form-label">Message</label>
          <textarea
            v-model="emailMessage"
            class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Enter your test message..."
          ></textarea>
        </div>

        <!-- Email Mode Selection -->
        <div class="p-3 border rounded-lg bg-gray-50">
          <div class="flex items-center justify-between">
            <div>
              <label class="text-form-label">Email Mode</label>
              <div class="text-xs text-muted-foreground mt-1">
                {{
                  useRealEmails
                    ? 'Send real emails via backend server'
                    : 'Simulation mode (no real emails sent)'
                }}
              </div>
            </div>
            <label class="flex items-center cursor-pointer">
              <input
                v-model="useRealEmails"
                type="checkbox"
                class="sr-only"
                @change="checkBackendStatus"
              />
              <div
                class="relative w-11 h-6 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out"
                :class="useRealEmails ? 'bg-blue-600' : 'bg-gray-200'"
              >
                <div
                  class="absolute left-0.5 top-0.5 bg-white w-5 h-5 rounded-full transition-transform duration-200 ease-in-out"
                  :class="useRealEmails ? 'transform translate-x-5' : ''"
                ></div>
              </div>
              <span class="ml-2 text-sm font-medium">
                {{ useRealEmails ? 'Real Emails' : 'Simulation' }}
              </span>
            </label>
          </div>

          <!-- Backend Status -->
          <div v-if="useRealEmails && backendStatus" class="mt-2">
            <div
              class="flex items-center text-xs"
              :class="backendStatus.available ? 'text-green-600' : 'text-red-600'"
            >
              <div
                class="w-2 h-2 rounded-full mr-2"
                :class="backendStatus.available ? 'bg-green-500' : 'bg-red-500'"
              ></div>
              {{ backendStatus.message }}
            </div>
          </div>
        </div>

        <Button :disabled="sending || !testEmail" class="w-full" @click="sendTestEmail">
          <Mail class="h-4 w-4 mr-2" />
          {{ sending ? 'Sending...' : 'Send Test Email' }}
        </Button>
      </div>

      <!-- Results -->
      <div
        v-if="lastResult"
        class="p-3 rounded-lg border"
        :class="lastResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'"
      >
        <div class="flex items-start">
          <CheckCircle v-if="lastResult.success" class="h-5 w-5 text-green-500 mr-2 mt-0.5" />
          <AlertCircle v-else class="h-5 w-5 text-red-500 mr-2 mt-0.5" />
          <div>
            <div
              class="text-sm font-medium"
              :class="lastResult.success ? 'text-green-800' : 'text-red-800'"
            >
              {{ lastResult.success ? 'Email sent successfully!' : 'Email sending failed' }}
            </div>
            <div class="text-xs text-muted-foreground mt-1">
              {{
                lastResult.success
                  ? `Message ID: ${lastResult.messageId || 'N/A'}`
                  : lastResult.error
              }}
            </div>
            <div class="text-xs text-muted-foreground">
              {{ new Date().toLocaleString() }}
            </div>
          </div>
        </div>
      </div>

      <!-- Configuration Info -->
      <div class="text-xs text-muted-foreground p-3 bg-gray-50 rounded-lg">
        <strong>Configuration:</strong>
        <br />
        SMTP Server: smtp.sendgrid.net:587
        <br />
        From Email: {{ fromEmail }}
        <br />
        API Key: {{ maskedApiKey }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Badge } from '@/ui/badge';
import { AlertCircle, CheckCircle, Mail } from 'lucide-vue-next';
import { sendGridProxyService } from '@/services/sendGridProxyService';
import { sendGridProductionService } from '@/services/sendGridProductionService';
import { useToast } from '@/composables/useToast';

const { success: toastSuccess, error: toastError } = useToast();

// Form data
const testEmail = ref('');
const emailSubject = ref('Test Email from CRM System');
const emailMessage = ref(
  'This is a test email sent from your CRM system using SendGrid integration. If you receive this email, the integration is working correctly!'
);

// State
const sending = ref(false);
const lastResult = ref<{ success: boolean; messageId?: string; error?: string } | null>(null);
const useRealEmails = ref(false);
const backendStatus = ref<{ available: boolean; message: string } | null>(null);

// Computed properties
const configInfo = computed(() => sendGridProxyService.getConfigInfo());
const fromEmail = computed(() => configInfo.value.fromEmail);
const maskedApiKey = computed(() => configInfo.value.apiKey);

// Check backend status
const checkBackendStatus = async () => {
  backendStatus.value = await sendGridProductionService.getStatus();
};

// Send test email
const sendTestEmail = async () => {
  if (!testEmail.value) {
    toastError('Please enter a test email address');
    return;
  }

  sending.value = true;
  lastResult.value = null;

  try {
    const service = useRealEmails.value ? sendGridProductionService : sendGridProxyService;
    const result = await service.sendEmail({
      to: [testEmail.value],
      subject: emailSubject.value,
      body: emailMessage.value,
      isHtml: false,
      priority: 'normal',
    });

    lastResult.value = result;

    if (result.success) {
      const mode = useRealEmails.value ? 'REAL EMAIL' : 'SIMULATION';
      toastSuccess(`${mode} sent successfully!`);
    } else {
      toastError(`Failed to send email: ${result.error}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    lastResult.value = {
      success: false,
      error: errorMessage,
    };
    toastError(`Error sending email: ${errorMessage}`);
  } finally {
    sending.value = false;
  }
};

// Check backend status on component mount
import { onMounted } from 'vue';
onMounted(() => {
  checkBackendStatus();
});
</script>
