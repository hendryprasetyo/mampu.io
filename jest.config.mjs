import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  testEnvironment: "jest-environment-jsdom",

  coverageProvider: "v8",

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^@/public/(.*)$": "<rootDir>/public/$1",
  },

  collectCoverageFrom: [
    // components
    "src/components/**/*.{ts,tsx}",

    // exclude ui folder
    "!src/components/ui/**",

    // exclude test files
    "!src/components/**/*.test.{ts,tsx}",

    // app page
    "src/app/page.tsx",

    // specific lib file
    "src/lib/utils.ts",
  ],

  coveragePathIgnorePatterns: ["/node_modules/", "/.next/"],
};

export default createJestConfig(customJestConfig);
