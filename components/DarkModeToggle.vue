<script setup lang="ts">
import { useColorMode } from "#imports";
import { computed } from "vue";

const colorMode = useColorMode();

const isDark = computed({
    get: () => colorMode.value === "dark",
    set: (value: boolean) => {
        colorMode.preference = value ? "dark" : "light";
    },
});
</script>

<template>
    <div>
        <USwitch
            v-model="isDark"
            size="sm"
            color="primary"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'" />
    </div>
</template>
