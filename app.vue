<script setup lang="ts">
import AppMasthead from "./components/AppMasthead.vue";
import ChatIndex from "./components/Chat/ChatIndex.vue";

// will optionally be backend-driven/configurable in future */
const hasMasthead = true; // Temporary flag to control masthead visibility
</script>

<template>
    <div class="app-layout">
        <AppMasthead v-if="hasMasthead" />
        <main class="content">
            <ChatIndex />
        </main>
    </div>
</template>
