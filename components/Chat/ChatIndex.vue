<script setup lang="ts">
import { ref } from "vue";
import { UButton, UInput, USkeleton } from "#components";
import type { ButtonProps } from "@nuxt/ui";

const assistantActions: ButtonProps[] = [
    {
        label: "View Details",
        color: "info",
        variant: "ghost",
        icon: "i-lucide-eye",
    },
    {
        color: "warning",
        variant: "ghost",
        icon: "i-lucide-bookmark",
    },
];

// Dummy chat messages for UI demo
const chatMessages = ref([
    { id: 1, role: "user", content: "Analyze this dataset", timestamp: new Date() },
    {
        id: 2,
        role: "assistant",
        content: "I'll help you analyze your dataset. What specific analysis would you like me to perform?",
        timestamp: new Date(),
    },
]);

const chatInput = ref("");
const isLoadingResponse = ref(false);

// Dummy functions - do nothing for now
function sendMessage() {
    if (!chatInput.value.trim()) {
        return;
    }

    chatMessages.value.push({
        id: Date.now(),
        role: "user",
        content: chatInput.value,
        timestamp: new Date(),
    });

    chatInput.value = "";

    isLoadingResponse.value = true;

    // Dummy response
    setTimeout(() => {
        chatMessages.value.push({
            id: Date.now() + 1,
            role: "assistant",
            content: "This is a dummy response. Real analysis functionality will be added later.",
            timestamp: new Date(),
        });
        isLoadingResponse.value = false;
    }, 1000);
}
</script>

<template>
    <div class="chat-layout">
        <div class="chat-panel">
            <div class="chat-messages">
                <div v-for="message in chatMessages" :key="message.id" class="message">
                    <div v-if="message.role === 'user'" class="user-message-container">
                        <UAlert color="neutral" variant="outline" class="ml-4 message-content">
                            <template v-slot:description>
                                {{ message.content }}
                            </template>
                        </UAlert>

                        <div class="message-indicators mr-2">
                            <small>
                                {{ message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }}
                            </small>
                        </div>
                    </div>

                    <div v-else-if="!isLoadingResponse" class="assistant-message-container">
                        <UAlert color="neutral" variant="outline" :actions="assistantActions">
                            <template v-slot:description>
                                {{ message.content }}
                            </template>
                        </UAlert>

                        <div class="message-indicators ml-2">
                            <small>
                                {{ message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }}
                            </small>
                        </div>
                    </div>
                </div>

                <div v-if="isLoadingResponse" class="flex items-center gap-4">
                    <USkeleton class="h-12 w-12 rounded-full"></USkeleton>

                    <div class="grid gap-2">
                        <USkeleton class="h-4 w-[250px]" />
                        <USkeleton class="h-4 w-[200px]" />
                    </div>
                </div>
            </div>

            <div class="chat-input-container">
                <div class="chat-input-row">
                    <UInput
                        v-model="chatInput"
                        :loading="isLoadingResponse"
                        :disabled="isLoadingResponse"
                        loading-icon="i-lucide-loader"
                        placeholder="Ask about the dataset..."
                        size="lg"
                        class="flex-1"
                        @keydown.enter="sendMessage" />
                    <UButton
                        @click="sendMessage"
                        :disabled="!chatInput.trim()"
                        :loading="isLoadingResponse"
                        size="lg"
                        color="secondary">
                        Send
                    </UButton>
                </div>

                <div class="chat-input-row">
                    <small class="w-full text-center mt-1">Outputs may require verification.</small>
                </div>
            </div>
        </div>

        <div class="details-panel">
            <div class="details-header">
                <h3>Details & Preview</h3>
            </div>
            <div class="details-content">
                <p class="placeholder-text">Analysis details and previews will appear here</p>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.chat-layout {
    display: flex;
    height: 100%;
    gap: 1px;
    background-color: var(--ui-border);
}

.chat-panel {
    flex: 0 0 70%;
    display: flex;
    flex-direction: column;
    background-color: var(--color-background);
    height: 100%;
}

.chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: var(--space-4);
    background-color: #f5f5f5;
    min-height: 0;

    .dark & {
        background-color: var(--color-surface);
    }
}

.message {
    margin-bottom: var(--space-4);

    .user-message-container {
        display: flex;
        flex-direction: column;
        align-items: end;
        margin-left: calc(var(--space-8) * 4);

        .message-content {
            width: fit-content;
        }
    }

    .assistant-message-container {
        .message-content {
            padding: var(--space-3);
            color: var(--color-text-primary);
            word-wrap: break-word;
            box-shadow: var(--shadow-lg);

            .dark & {
                color: var(--color-text-primary);
            }
        }
    }
}

.chat-input-container {
    flex-shrink: 0;
    padding: var(--space-4);
    background-color: var(--color-surface);
    border-top: 1px solid var(--ui-border);

    .dark & {
        background-color: var(--color-surface);
    }
}

.chat-input-row {
    display: flex;
    gap: var(--space-2);
    align-items: center;
}

.details-panel {
    flex: 0 0 30%;
    display: flex;
    flex-direction: column;
    background-color: #f8fafc;
    height: 100%;

    .dark & {
        background-color: var(--color-surface);
    }
}

.details-header {
    flex-shrink: 0;
    padding: var(--space-4);
    border-bottom: 1px solid var(--ui-border);
    background-color: white;

    h3 {
        margin: 0;
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
        color: var(--color-text-primary);
    }

    .dark & {
        background-color: var(--color-surface);
    }
}

.details-content {
    flex: 1;
    padding: var(--space-4);
    overflow-y: auto;
}

.placeholder-text {
    color: var(--color-text-secondary);
    font-style: italic;
    text-align: center;
    margin-top: var(--space-8);
}
</style>
