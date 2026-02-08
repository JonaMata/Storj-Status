<script setup lang="ts">
const props = defineProps({
  satellite: {
    type: Object,
    required: true
  }
})

type AuditDataItem = {
  datetime: string
  online: number
  offline: number
}

const AuditData = computed<AuditDataItem[]>(() => {
  return props.satellite.auditHistory.windows.map((audit: any) => ({
    datetime: audit.windowStart,
    online: audit.onlineCount,
    offline: audit.totalCount - audit.onlineCount,
    onlinePercentage: audit.onlineCount / audit.totalCount * 100,
    offlinePercentage: (audit.totalCount - audit.onlineCount) / audit.totalCount * 100
  }))
})

const AuditCategories = {
  offlinePercentage: { name: 'Offline', color: 'var(--ui-error)' },
  onlinePercentage: { name: 'Online', color: 'var(--ui-primary)' }
}

const xFormatter = (i: number): string => `${AuditData.value[i]?.datetime}`
const yFormatter = (tick: number, _i?: number, _ticks?: number[]) =>
  tick.toString()
</script>

<template>
  <BarChart
    :data="AuditData"
    :stacked="true"
    :height="300"
    :categories="AuditCategories"
    :y-axis="['offlinePercentage', 'onlinePercentage']"
    :group-padding="0"
    :bar-padding="0.2"
    :x-num-ticks="6"
    :radius="4"
    :x-formatter="xFormatter"
    :y-formatter="yFormatter"
    :legend-position="LegendPosition.TopRight"
    :hide-legend="false"
    :y-grid-line="true"
    :tooltip-title-formatter="tooltipTitleFormatter"
  >
    <template #tooltip="{ values }">
      Online: {{ values?.datum.online }}<br>
      Offline: {{ values?.datum.offline }}
    </template>
  </BarChart>
</template>

<style scoped>

</style>
