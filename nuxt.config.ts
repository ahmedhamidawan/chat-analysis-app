export default defineNuxtConfig({
    devtools: { enabled: true },

    app: {
        head: {
            title: "Galaxy Chat Analysis App",
            meta: [
                {
                    name: "description",
                    content:
                        "Interactive Galaxy tool for data analysis via natural language using LLMs and DSPy framework",
                },
            ],
            link: [
                // TODO: It would be ideal if this is also made configurable
                { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
            ],
        },
    },

    typescript: {
        typeCheck: true,
    },

    css: ["~/assets/css/main.css", "~/assets/scss/main.scss"],

    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@import "~/assets/scss/variables.scss";',
                },
            },
        },
    },

    modules: ["@nuxt/image", "@nuxt/ui"],
});
