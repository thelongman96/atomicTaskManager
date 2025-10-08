import { defineConfig } from 'cypress';
import { devServer } from '@cypress/vite-dev-server';
import viteConfig from './vite.config';

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('dev-server:start', async (options) => {
        return await devServer({
          options,
          viteConfig,
        });
      });
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,ts,jsx,tsx}',
    baseUrl: 'http://localhost:5173',
    supportFile: 'cypress/support/e2e.ts'
  },
});
