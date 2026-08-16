// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config = ({
  testDir: './ryan-test',
  timeout: 50 * 10000,

  expect: {
    timeout: 20000
  },

  use:{
  browserName: 'chromium',

  },
});
module.exports = config;


