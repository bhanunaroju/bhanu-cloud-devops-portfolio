import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This base path matches the suggested repository name in README.md.
// If you choose a different repository name, update it here.
export default defineConfig({
  plugins: [react()],
  base: '/bhanu-cloud-devops-portfolio/',
});
