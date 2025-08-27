module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/tests/**/*.test.cjs'
  ],
  collectCoverageFrom: [
    'src/**/*.{js,ts}',
    '!src/**/*.d.ts'
  ],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.cjs']
};