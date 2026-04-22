// jest.config.js
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'jsdom',


  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',


    '\\.(css|scss)$': 'identity-obj-proxy',
    '\\.(png|jpg|jpeg|svg)$': '<rootDir>/src/__mocks__/fileMock.js',
  },

  testPathIgnorePatterns: [
    '/node_modules/',
    '/.next/',
    '/__mocks__/',  
  ],

  collectCoverageFrom: [
    'src/pages/**/*.{js,jsx}',
    'src/components/**/*.{js,jsx}',
    'src/lib/**/*.{js,jsx}',
    '!src/pages/_app.js',
    '!src/pages/_document.js',
    '!src/pages/api/**',
  ],
}

module.exports = createJestConfig(customJestConfig)