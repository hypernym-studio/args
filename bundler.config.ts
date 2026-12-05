import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    { input: './src/index.ts' },
    { dts: './src/types.ts', output: './dist/index.d.ts' },
  ],
})

export { config as default }
