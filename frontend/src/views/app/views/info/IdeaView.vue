<template>
    <SectionWrapper>
        <LoadingSpinner v-if="isLoading" />

        <template v-else-if="pageContent">
            <SectionHeader :title="pageContent.pageTitle" />

            <div class="max-w-3xl mx-auto space-y-4 text-ink/80 leading-relaxed">
                <SafeHtml
                    v-for="(paragraph, index) in pageContent.paragraphs"
                    :key="index"
                    :content="paragraph"
                    tag="p"
                />
            </div>
        </template>

        <ErrorMessage
            v-else-if="error"
            :message="error"
        />
    </SectionWrapper>
</template>

<script setup lang="ts">
import ErrorMessage from '@/components/ErrorMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import SafeHtml from '@/components/SafeHtml.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import SectionWrapper from '@/components/SectionWrapper.vue'
import { useNotifier } from '@/composables/useNotifier'
import type { IdeaPageContent } from '@/interface/IdeaPageContent.interface'
import { ideaPageContent } from '@/services/api/services'
import { onMounted, ref } from 'vue'

const notifier = useNotifier()

const pageContent = ref<IdeaPageContent | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)

onMounted(async () => {
    await loadContentData()
})

async function loadContentData(): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
        pageContent.value = await ideaPageContent.getAll()
    } catch (err) {
        console.error('Failed to load idea page content:', err)
        error.value = 'Nepodařilo se načíst obsah stránky'
        notifier.error('Nepodařilo se načíst obsah stránky')
    } finally {
        isLoading.value = false
    }
}
</script>
