import { describe, it, expect, beforeEach } from "vitest";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerLeaveTools } from "../../src/tools/leave.js";
import { createMockClient } from "./mock-client.js";
import type { RipplingClient } from "../../src/clients/rippling-client.js";

describe("Leave Tools", () => {
  let server: McpServer;
  let client: RipplingClient;

  beforeEach(() => {
    server = new McpServer({ name: "test", version: "0.0.1" });
    client = createMockClient();
    registerLeaveTools(server, client);
  });

  it("registers all leave tools without error", () => {
    expect(server).toBeDefined();
  });
});
