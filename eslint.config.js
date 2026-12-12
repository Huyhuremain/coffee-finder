import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: { ecmaVersion: 2020, globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', {
        allowConstantExport: true,
        allowExportNames: [
          'FAVORITES_STORAGE_KEY',
          'parseFavoriteIds',
          'readFavoriteIds',
          'writeFavoriteIds',
          'useFavorites',
          'getBrowserLocation',
          'useLocation',
          'useToast',
          'DISTANCE_UNIT_STORAGE_KEY',
          'readDistanceUnit',
          'usePreferences',
          'useCafeData',
          'validateCafeForm',
          'WEBSITE_CONFIG_STORAGE_KEY',
          'defaultWebsiteConfig',
          'isValidWebsiteConfig',
          'readWebsiteConfig',
          'useWebsiteConfig',
        ],
      }],
    },
  },
)
