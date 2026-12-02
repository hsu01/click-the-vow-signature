import { defineConfig } from '@playwright/test'
export default defineConfig({testDir:'./tests/browser',timeout:45000,expect:{timeout:8000},workers:2,reporter:'list',use:{baseURL:'http://127.0.0.1:5174',reducedMotion:'reduce',screenshot:'only-on-failure'},webServer:{command:'npm run dev -- --strictPort',url:'http://127.0.0.1:5174',reuseExistingServer:false,timeout:30000}})
