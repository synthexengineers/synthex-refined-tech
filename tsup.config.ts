import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'tokens/index': 'tokens/index.ts',
    'react/index': 'src/components/library/react/index.ts',
    'angular/index': 'src/components/library/angular/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  clean: false,
  sourcemap: true,
  treeshake: true,
  external: [
    'react',
    'react-dom',
    '@angular/core',
    '@angular/common',
    'rxjs',
    'gsap',
    'tailwindcss',
  ],
});
