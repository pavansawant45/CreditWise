import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  {
    files: ['**/*.js'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
    rules: {
      // Express needs all four parameters to recognise an error handler
      'no-unused-vars': ['error', { argsIgnorePattern: '^next$' }],
    },
  },
])
