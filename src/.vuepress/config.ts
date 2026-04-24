import { defineUserConfig } from "vuepress";
import { hopeTheme } from "vuepress-theme-hope";
import { viteBundler } from "@vuepress/bundler-vite";

export default defineUserConfig({
    bundler: viteBundler({
        viteOptions: {
            build: {
                rollupOptions: {
                    external: [/^\/media\/.*/],
                },
            },
        },
    }),
    base: "/vuepress/",
    lang: "ru-RU",

    title: "Stormbpmn Docs",
    description: "Документация Stormbpmn",
    head: [
        ["link", { rel: "icon", href: "/vuepress/favicon.svg", type: "image/svg+xml" }],
        ["link", { rel: "stylesheet", href: "/vuepress/stylesheets/bpmn-embedded.css" }],
        ["link", { rel: "stylesheet", href: "/vuepress/stylesheets/bpmn-codes.css" }],
        ["link", { rel: "stylesheet", href: "/vuepress/stylesheets/extra.css" }],
        ["link", { rel: "stylesheet", href: "https://unpkg.com/primeicons/primeicons.css" }],
    ],

    theme: hopeTheme({
        fullscreen: true,
        plugins: {
            searchPro: {
                indexContent: true,
            },
            copyCode: {},
            mdEnhance: {
                mark: true,
                align: true,
                attrs: false,
                tasklist: true,
                hint: true,
                component: true,
            },
        },
        repo: "KotskinKotskin/stormbpmn_new_doc",
        repoLabel: "GitHub",
        repoDisplay: true,
        docsRepo: "KotskinKotskin/stormbpmn_new_doc",
        docsDir: "src",
        docsBranch: "main",
        editLink: true,
        headerDepth: 2,
        footer: "",
        hotReload: true,
        iconAssets: "fontawesome",
        lastUpdated: true,

        logo: "https://new.stormbpmn.com/favicon.svg",

        navbar: [
        {
                "text": "Главная",
                "link": "/"
        },
        {
                "text": "Начинающим пользователям",
                "link": "/beginners/"
        },
        {
                "text": "Аналитикам",
                "link": "/analytics/"
        },
        {
                "text": "Архитекторам",
                "link": "/architects/"
        },
        {
                "text": "Администраторам",
                "link": "/admins/"
        },
        {
                "text": "Согласующим",
                "link": "/approvals/"
        },
        {
                "text": "Всем",
                "link": "/all/"
        }
],
        sidebar: {
        "/": [
                {
                        "text": "Быстрый старт",
                        "link": "/main/quick_start/"
                },
                {
                        "text": "FAQ по Stormbpmn",
                        "link": "/main/faq/"
                },
                {
                        "text": "Видеозаписи",
                        "link": "/main/extra_content/videos/",
                        "children": [
                                {
                                        "text": "Работа с версионированием процессов в Stormbpmn",
                                        "link": "/main/extra_content/videos/versioning/"
                                },
                                {
                                        "text": "Мастер-класс: моделируем процессы Stormbpmn в Stormbpmn",
                                        "link": "/main/extra_content/videos/process_modeling/"
                                },
                                {
                                        "text": "Как согласовывать процессы в Stormbpmn и нотации BPMN",
                                        "link": "/main/extra_content/videos/approve_process/"
                                },
                                {
                                        "text": "BPMN не для оптимизации процессов",
                                        "link": "/main/extra_content/videos/optimise/"
                                }
                        ]
                },
                {
                        "text": "О документации",
                        "link": "/main/about_doc/",
                        "children": [
                                {
                                        "text": "Коммит в документацию",
                                        "link": "/main/about_doc/commitment/"
                                }
                        ]
                }
        ],
        "/architects/": [
                {
                        "text": "Работа с элементами архитектуры",
                        "link": "/architects/architecture_elements/"
                },
                {
                        "text": "Создание, изменение, удаление бизнес-процессов",
                        "link": "/architects/work_with_bp_tree/"
                }
        ],
        "/admins/": [
                {
                        "text": "Работа с версионированием процессов",
                        "link": "/admins/version/"
                }
        ],
        "/approvals/": [
                {
                        "text": "Согласование процесса",
                        "link": "/approvals/approve/"
                }
        ],
        "/all/": [
                {
                        "text": "Отправка процесса на согласование",
                        "link": "/all/approval_request/"
                },
                {
                        "text": "Работа с оверлеями",
                        "link": "/all/overlays/"
                }
        ]
},
    }),
});
