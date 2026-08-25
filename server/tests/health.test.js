import test from "node:test";
import assert from "node:assert/strict";
import { getHealth } from "../src/controllers/healthController.js";

test("GET /api/health returns ok status", async () => {
  const responseState = {
    statusCode: null,
    body: null,
  };

  const response = {
    status(code) {
      responseState.statusCode = code;
      return this;
    },
    json(payload) {
      responseState.body = payload;
      return this;
    },
  };

  await getHealth({}, response);

  assert.equal(responseState.statusCode, 200);
  assert.equal(responseState.body.success, true);
  assert.deepEqual(responseState.body.data, { status: "ok" });
});
