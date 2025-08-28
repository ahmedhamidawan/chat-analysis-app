<script setup lang="ts">
import { NuxtImg } from "#components";
import { ref } from "vue";
import DarkModeToggle from "./DarkModeToggle.vue";

/** Masthead Title - will be optionally backend-driven/configurable in future */
const appTitle = ref("Chat Analysis");

/** Masthead Logo - will be optionally backend-driven/configurable in future */
const mastheadLogo = ref("https://usegalaxy.org/static/favicon.svg");
</script>

<template>
    <header class="masthead">
        <div class="masthead-content-left">
            <NuxtImg v-if="mastheadLogo" :src="mastheadLogo" alt="Chat Analysis Logo" class="site-logo" width="120" />

            <h1 class="site-title">{{ appTitle }}</h1>
        </div>

        <div class="masthead-content-right">
            <DarkModeToggle />
        </div>
    </header>
</template>
