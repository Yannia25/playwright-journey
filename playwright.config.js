// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config = ({
  testDir: './ryan-test',
  timeout: 30 * 1000,

  use:{
  browserName: 'chromium',

  },
});
module.exports = config;
