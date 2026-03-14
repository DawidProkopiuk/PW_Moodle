import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig(
   eslint.configs.recommended,
   ...tseslint.configs.recommended,
   {
      ignores: ['**/dist/**', '**/node_modules/**', '**/playwright-report/**'],
   },
   {
      files: ['**/*.ts', '**/*.js'],
      languageOptions: {
         parserOptions: {
            project: true,
            tsconfigRootDir: import.meta.dirname,
         },
      },
      rules: {
         'semi': ['error', 'always'],
         'prefer-const': 'error',
         '@typescript-eslint/no-unused-vars': 'warn',
         '@typescript-eslint/no-explicit-any': 'warn',
         '@typescript-eslint/consistent-type-assertions': 'warn',
         '@typescript-eslint/no-floating-promises': 'error',
         '@typescript-eslint/await-thenable': 'error',
         "@typescript-eslint/explicit-function-return-type": [
            "error",
            {
               "allowExpressions": true,
               "allowTypedFunctionExpressions": true,
               "allowHigherOrderFunctions": true,
               "allowIIFEs": true
            }
         ]
      },
   }
);