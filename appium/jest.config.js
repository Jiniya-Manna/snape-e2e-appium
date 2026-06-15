module.exports = {
  testTimeout: 30000,
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/*.test.ts"],
  moduleFileExtensions: ["ts", "js", "json", "node"],
  maxWorkers: 1,
  reporters: [
    "default",
    [
      "jest-html-reporter",
      {
        pageTitle: "SnapE-Cabs E2E Test Report",
        outputPath: "./reports/test-report.html",
        includeFailureMsg: true,
        includeConsoleLog: true,
      },
    ],
  ],
};
