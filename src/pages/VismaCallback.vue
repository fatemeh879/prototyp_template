<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <h2 class="mt-6 text-heading-lg font-extrabold text-gray-900">
          {{
            loading
              ? 'Connecting to Visma...'
              : success
                ? 'Connected Successfully!'
                : 'Connection Failed'
          }}
        </h2>

        <div v-if="loading" class="mt-4">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p class="mt-2 text-caption text-gray-600">Processing your authentication...</p>
        </div>

        <div v-else-if="success" class="mt-4">
          <div class="rounded-full h-8 w-8 bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle class="h-5 w-5 text-green-600" />
          </div>
          <p class="mt-2 text-caption text-gray-600">You will be redirected shortly...</p>
        </div>

        <div v-else class="mt-4">
          <div class="rounded-full h-8 w-8 bg-red-100 flex items-center justify-center mx-auto">
            <XCircle class="h-5 w-5 text-red-600" />
          </div>
          <p class="mt-2 text-caption text-red-600">{{ errorMessage }}</p>
          <Button class="mt-4" @click="goHome">Go to Dashboard</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { CheckCircle, XCircle } from 'lucide-vue-next';
import { Button } from '@/ui/button';
import { vismaService } from '@/api/services/vismaService';
import { useToast } from '@/composables/useToast';

const route = useRoute();
const router = useRouter();
const { showToast } = useToast();

const loading = ref(true);
const success = ref(false);
const errorMessage = ref('');

const goHome = () => {
  router.push('/');
};

onMounted(async () => {
  try {
    const code = route.query.code as string;
    const state = route.query.state as string;
    const error = route.query.error as string;

    if (error) {
      throw new Error(`OAuth error: ${error}`);
    }

    if (!code || !state) {
      throw new Error('Missing authorization code or state parameter');
    }

    // Exchange code for token
    const tokenExchangeSuccess = await vismaService.exchangeCodeForToken(code, state);

    if (tokenExchangeSuccess) {
      success.value = true;
      showToast('Successfully connected to Visma!', 'success');

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } else {
      throw new Error('Failed to exchange authorization code for access token');
    }
  } catch (error) {
    console.error('OAuth callback error:', error);
    errorMessage.value = error instanceof Error ? error.message : 'Unknown error occurred';
    success.value = false;

    // Check if it's an access denied error
    if (error instanceof Error && error.message.toLowerCase().includes('access')) {
      showToast(
        'Access denied. Please check your user roles and company permissions in Visma.',
        'error'
      );
    } else {
      showToast('Failed to connect to Visma', 'error');
    }
  } finally {
    loading.value = false;
  }
});
</script>
