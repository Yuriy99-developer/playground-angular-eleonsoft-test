module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  moduleFileExtensions: ['ts', 'js', 'html'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest']
  },
  testMatch: ['**/?(*.)+(spec|test).+(ts|js)']
};
