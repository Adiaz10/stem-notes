
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';

import remarkMath from 'remark-math';
import rehypeMathjax from 'rehype-mathjax/svg';

import remarkNumbering from './src/plugins/remark-numbering.mjs';

export default defineConfig({

    site: 'https://adiaz10.github.io',

    base: '/stem-notes',

    output: 'static',

    integrations: [
        mdx()
    ],

    markdown: {
        processor: unified({

            remarkPlugins: [
                remarkMath,
                remarkNumbering
            ],

            rehypePlugins: [
                rehypeMathjax
            ]

        })
    }

});
