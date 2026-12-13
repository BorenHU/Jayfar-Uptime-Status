<template>
  <footer class="w-full border-t border-edge bg-muted/40">
    <div class="max-w-[1200px] mx-auto w-full py-6 px-3 sm:px-8 text-center relative">
      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-4"
      >
        <button
          v-show="showBackToTop"
          @click="scrollToTop"
          class="fixed bottom-20 right-6 p-3 rounded-full shadow-card
            bg-card text-muted-foreground
            hover:text-primary-500 hover:shadow-card-hover
            border border-edge
            transition-all duration-200 z-50 group"
        >
          <Icon
            icon="carbon:arrow-up"
            class="w-6 h-6 transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </button>
      </Transition>

      <div class="flex flex-col items-center gap-4 text-sm text-muted-foreground">
        <div class="flex items-center gap-4">
          <a
            :href="SITE.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center p-2 rounded-lg transition-colors duration-200
              text-muted-foreground hover:text-primary-500 hover:bg-primary-500/10"
          >
            <Icon icon="ri:github-line" class="w-5 h-5" />
          </a>
          <a
            :href="SITE.homeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center p-2 rounded-lg transition-colors duration-200
              text-muted-foreground hover:text-primary-500 hover:bg-primary-500/10"
          >
            <Icon icon="carbon:home" class="w-5 h-5" />
          </a>
        </div>
        <div class="flex flex-col items-center gap-1">
          <div>
            <a
              :href="SITE.homeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold jayfar-brand hover:opacity-90 transition-opacity"
            >{{ SITE.brand }}</a>
            · {{ t('footer.projectsStatus') }}
          </div>
          <div>
            {{ t('footer.poweredBy') }}
            <a
              href="https://uptimerobot.com"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-foreground hover:text-primary-500 transition-colors"
            >{{ t('footer.uptimeRobot') }}</a>
            {{ t('footer.apiInterface') }} · {{ t('footer.checkFrequency') }}
          </div>
          <div>
            {{ t('footer.copyright') }} © {{ startYear }} - {{ new Date().getFullYear() }}
            <a
              :href="SITE.homeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-foreground hover:text-primary-500 transition-colors"
            >{{ SITE.brand }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { SITE } from '@/config/projects'

const { t } = useI18n()
const startYear = 2024
const showBackToTop = ref(false)
const SCROLL_THRESHOLD = 300

const handleScroll = () => {
  showBackToTop.value = window.scrollY > SCROLL_THRESHOLD
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
