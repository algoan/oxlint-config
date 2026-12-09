import { defineConfig } from 'oxlint';
import algoan from '../index.js';

export default defineConfig({
  extends: [algoan],
  options: { typeAware: true },
});
