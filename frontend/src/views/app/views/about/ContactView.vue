<template>
    <SectionWrapper
        padding-y="none"
        custom-class="pt-8 pb-10 md:pt-12 md:pb-20"
    >
        <LoadingSpinner v-if="isLoading" />

        <template v-else-if="pageContent">
            <SectionHeader :title="pageContent.pageTitle">
                <SafeHtml
                    :content="pageContent.introText"
                    class="mx-auto max-w-2xl text-base leading-relaxed"
                />
            </SectionHeader>

            <div class="grid gap-4 md:grid-cols-2 md:gap-6">
                <div class="flex h-full flex-col rounded-2xl bg-primary-50 p-5 text-center md:p-8">
                    <h3 class="mb-4 flex items-center justify-center gap-2 text-xl font-semibold text-ink">
                        <iconify-icon
                            icon="mdi:office-building-outline"
                            :inline="true"
                            class="text-xl text-primary"
                            aria-hidden="true"
                        />
                        {{ pageContent.addressSectionTitle }}
                    </h3>
                    <div class="flex flex-1 flex-col items-center justify-center">
                        <address class="not-italic space-y-1 text-ink/80">
                            <div>{{ pageContent.address.organizationName }}</div>
                            <div>{{ pageContent.address.street }}</div>
                            <div>{{ pageContent.address.city }}, {{ pageContent.address.zipCode }}</div>
                        </address>

                        <a
                            v-if="pageContent.address.mapLink"
                            :href="pageContent.address.mapLink"
                            target="_blank"
                            rel="noopener"
                            class="mt-5 inline-flex items-center justify-center gap-2 font-medium"
                        >
                            <iconify-icon
                                icon="mdi:map-marker"
                                :inline="true"
                                class="text-lg"
                                aria-hidden="true"
                            />
                            {{ pageContent.showMap }}
                        </a>
                    </div>
                </div>

                <div class="flex h-full flex-col rounded-2xl bg-primary-50 p-5 text-center md:p-8">
                    <h3 class="mb-4 flex items-center justify-center gap-2 text-xl font-semibold text-ink">
                        <iconify-icon
                            icon="mdi:email-outline"
                            :inline="true"
                            class="text-xl text-primary"
                            aria-hidden="true"
                        />
                        {{ pageContent.contactSectionTitle }}
                    </h3>
                    <div class="flex flex-1 flex-col items-center justify-center gap-3">
                        <a
                            :href="`mailto:${pageContent.contactInfo.email}`"
                            class="inline-flex items-center gap-2"
                        >
                            <iconify-icon
                                icon="mdi:email-outline"
                                :inline="true"
                                class="text-lg text-primary"
                                aria-hidden="true"
                            />
                            {{ pageContent.contactInfo.email }}
                        </a>
                        <a
                            :href="`tel:${pageContent.contactInfo.phone}`"
                            class="flex items-center gap-2"
                        >
                            <iconify-icon
                                icon="mdi:phone-outline"
                                :inline="true"
                                class="text-lg text-primary"
                                aria-hidden="true"
                            />
                            {{ pageContent.contactInfo.phone }}
                        </a>
                    </div>

                    <div
                        v-if="pageContent.contactInfo.facebook || pageContent.contactInfo.instagram"
                        class="mt-5 flex items-center justify-center gap-4"
                    >
                        <a
                            v-if="pageContent.contactInfo.facebook"
                            :href="pageContent.contactInfo.facebook"
                            aria-label="Facebook"
                            target="_blank"
                            rel="noopener"
                        >
                            <iconify-icon
                                icon="mdi:facebook"
                                :inline="true"
                                class="text-xl"
                                aria-hidden="true"
                            />
                        </a>

                        <a
                            v-if="pageContent.contactInfo.instagram"
                            :href="pageContent.contactInfo.instagram"
                            aria-label="Instagram"
                            target="_blank"
                            rel="noopener"
                        >
                            <iconify-icon
                                icon="mdi:instagram"
                                :inline="true"
                                class="text-xl"
                                aria-hidden="true"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </template>

        <ErrorMessage
            v-else-if="error"
            :message="error"
        />
    </SectionWrapper>

    <SectionWrapper
        padding-y="none"
        background="muted"
        custom-class="py-10 md:py-20"
    >
        <SectionHeader :title="pageContent?.formSectionTitle || 'Napište nám'">
            <SafeHtml
                v-if="pageContent?.formSectionText"
                :content="pageContent.formSectionText"
                tag="p"
                class="mx-auto max-w-2xl"
            />
        </SectionHeader>

        <div class="panel w-full max-w-3xl mx-auto p-6 md:p-8">
            <ContactForm />
        </div>
    </SectionWrapper>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import SafeHtml from '@/components/SafeHtml.vue'
import SectionWrapper from '@/components/SectionWrapper.vue'
import ContactForm from './components/ContactForm.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { useNotifier } from '@/composables/useNotifier'
import { contactPageContent } from '@/services/api/services'
import type { ContactPageContent } from '@/interface/ContactPageContent.interface'

const notifier = useNotifier()

const pageContent = ref<ContactPageContent | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)

onMounted(async () => {
    await loadContentData()
})

async function loadContentData(): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
        const response = await contactPageContent.getAll()
        pageContent.value = response || null
    } catch (err) {
        console.error('Failed to load contact page content:', err)
        error.value = 'Nepodařilo se načíst obsah stránky'
        notifier.error('Nepodařilo se načíst obsah stránky')
    } finally {
        isLoading.value = false
    }
}
</script>
