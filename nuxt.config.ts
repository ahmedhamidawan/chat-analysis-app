export default defineNuxtConfig({
    devtools: { enabled: true },
    app: {
        head: {
            title: "Chat Analysis App",
            meta: [{ name: "description", content: "Chat Analysis Application" }],
        },
    },
    typescript: {
        typeCheck: true,
    },
});
