<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'apple-mobile-web-app-title', content: 'Storj Status' }
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'shortcut icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const storj = await useFetch('/api/node')

useSeoMeta({
  title: 'Storj Node Online Stats',
  description: 'Monitor the online status of your Storj node across all satellites.',
  ogTitle: 'Storj Node Online Stats',
  ogDescription: 'Monitor the online status of your Storj node across all satellites.',
  ogType: 'website'
})
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />

    <UHeader title="">
      <h1 class="text-2xl">
        Storj Node Online Stats
      </h1>
      <template #right>
        <span class="text-sm text-gray-500">Node URL: <a
          class="underline"
          :href="storj.data.value.apiUrl"
        >{{ storj.data.value.apiUrl }}</a></span>
      </template>
    </UHeader>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
