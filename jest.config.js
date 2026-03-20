
module.exports = {
  projects: [
    {
      displayName: 'server',
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: ['**/tests/**/*.test.ts'],
    },
    {
      displayName: 'client',
      preset: 'ts-jest',
      testEnvironment: 'jsdom',
      testMatch: ['**/client/src/components/**/*.test.tsx'],
      setupFilesAfterEnv: ['@testing-library/jest-dom'],
      globals: {
        'ts-jest': {
          tsconfig: 'client/tsconfig.json',
        },
      },
    },
  ],
};
