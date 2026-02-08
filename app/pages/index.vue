<script setup lang="ts">
const storj = await useFetch('/api/node')
</script>

<template>
  <UMain>
    <div class="p-4 grid grid-cols-1 xl:grid-cols-2 gap-4">
      <template
        v-for="satellite in storj.data.value.satellites"
        :key="satellite.id"
      >
        <UCard>
          <template #header>
            <div class="flex justify-between">
              <h2>{{ satellite.audits.satelliteName }}</h2>
              <div>
                Online: {{ (satellite.audits.onlineScore * 100).toFixed(2) }}%
              </div>
            </div>
          </template>
          <AuditGraph :satellite="satellite" />
        </UCard>
      </template>
    </div>
  </UMain>
</template>
