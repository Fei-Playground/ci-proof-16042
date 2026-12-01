import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, titleCase } from "../src/strings.js";

test("slugify makes a url-safe slug", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
});

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("hello world"), "Hello World");
});
