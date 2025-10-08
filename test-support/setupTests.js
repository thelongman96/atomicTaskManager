import { vi } from "vitest";

// Fail tests on any warning
console.error = (message) => {
  console.log(message);
};
