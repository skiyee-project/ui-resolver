import { defineConfig } from 'tsdown'

import pkg from './package.json'

const banner = `/**
* ${pkg.name} v${pkg.version}
* @author skiyee(https://github.com/skiyee)
* @license Apache License 2.0
* @copyright 2025-present skiyee All rights reserved.
**/`

export default defineConfig({
  entry: ['./src/index.ts'],
  format: ['cjs', 'es'],
  dts: true,
  clean: true,
  outputOptions: {
    banner,
    legalComments: 'none',
  },
})
