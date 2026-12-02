import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  storySorts: [{
    order: [
      'Overview',
      [
        'About RDS',
        'Changelog',
        'Getting Started',
        ['Overview', 'Installation', 'Next.js', 'WordPress', 'Accessibility'],
        'Stylebook',
        'Prototypes',
        ['Carleton Homepage', 'cutheme', 'FutureFunder', 'Layouts', 'Components'],
      ],
      'Components',
      [
        'Elements',
        'Content',
        'Media & Banners',
        'Navigation',
        'Forms',
        'Feedback',
        'Layout',
        'Template Parts',
        'Utilities',
      ],
      '*',
    ],
  }],
  addons: [{
    name: '@storybook/addon-docs',
    options: {
      mdxPluginOptions: {
        mdxCompileOptions: {
          remarkPlugins: [remarkGfm],
        },
      },
    },
  }, '@storybook/addon-a11y', '@storybook/addon-vitest', '@storybook/addon-mcp'],
  staticDirs: ['../public'],
  framework: '@storybook/react-vite',
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
  viteFinal: async (config) => {
    if (process.env.STORYBOOK_BASE_PATH) {
      config.base = process.env.STORYBOOK_BASE_PATH;
    }
    return config;
  },
};
export default config;
