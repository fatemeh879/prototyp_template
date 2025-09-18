<script setup lang="ts">
import StandardHeader from '@/components/layout/StandardHeader.vue';
</script>

<template>
  <div class="flex-1 flex flex-col overflow-hidden">
    <!-- Standard Header -->
    <StandardHeader
      title="Hem"
      :breadcrumbs="[{ label: 'Hem', to: '/home', isCurrentPage: true }]"
    />

    <!-- Page Content -->
    <main class="flex-1 overflow-x-hidden overflow-y-auto bg-background">
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-4xl mx-auto">
          <div class="bg-card rounded-lg shadow-lg p-6 border">
            <p class="text-muted-foreground mb-4">
              Välkommen till systemet! Använd navigationsmenyn för att komma åt olika funktioner.
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 class="font-semibold text-lg mb-2">Användarhantering</h3>
                <p class="text-muted-foreground mb-3">Hantera användarkonton och behörigheter.</p>
                <router-link
                  to="/settings/login-accounts"
                  class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  Gå till användarhantering
                </router-link>
              </div>

              <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 class="font-semibold text-lg mb-2">Inställningar</h3>
                <p class="text-muted-foreground mb-3">
                  Konfigurera system- och företagsinställningar.
                </p>
                <router-link
                  to="/settings"
                  class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  Gå till inställningar
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
