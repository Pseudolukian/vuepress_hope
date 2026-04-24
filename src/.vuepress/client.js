import { defineClientConfig } from "@vuepress/client";
import Fm from "./components/Fm.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("Fm", Fm);
  },
});
