// index.js — Fixed imports for MCP server

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import fs from "fs";
import path from "path";

// Create snippets directory
const snippetsDir = path.join(process.cwd(), "snippets");
if (!fs.existsSync(snippetsDir)) {
  fs.mkdirSync(snippetsDir);
}

// Create MCP server
const server = new McpServer({
  name: "snippet-server",
  version: "1.0.0"
});

// Tool 1: save_snippet
server.tool(
  "save_snippet",
  {
    title: "Save Snippet",
    description: "Save a code snippet with a name and language",
    inputSchema: {
      name: "string",
      language: "string",
      code: "string"
    }
  },
  async ({ name, language, code }) => {
    const filePath = path.join(snippetsDir, `${name}.${language}`);
    fs.writeFileSync(filePath, code);
    return {
      content: [{ type: "text", text: `Snippet "${name}" saved!` }]
    };
  }
);

// Tool 2: list_snippets
server.tool(
  "list_snippets",
  {
    title: "List Snippets",
    description: "List all saved snippet file names",
    inputSchema: {}
  },
  async () => {
    const files = fs.readdirSync(snippetsDir);
    return {
      content: [{ type: "text", text: files.join(", ") }]
    };
  }
);

// Connect server to stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);

console.log("MCP server running with save_snippet and list_snippets!");
