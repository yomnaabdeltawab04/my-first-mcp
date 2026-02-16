# My First MCP Server

This project is a simple MCP (Model Context Protocol) server built with Node.js for Claude Code.

- save_snippet – saves a code snippet to a local file
- list_snippets – lists all saved snippets

This project was created for an assignment to practice building and running an MCP server and connecting it to Claude Code.

---

## Tools

### save_snippet
Saves a code snippet with a name and language.

**Parameters:**
- name (string) – filename
- language (string) – file extension
- code (string) – code to save

**Example:**
Use save_snippet to save a snippet:
name = hello
language = js
code = console.log("Hello World");

---

### list_snippets
Lists all saved snippets in the `snippets` folder.

**Example:**
Use list_snippets

---

## How to Run

1. Install dependencies:
npm install

2. Start the MCP server:
npm start

3. Make sure the `.mcp.json` file is set up so Claude Code can connect to this MCP server.
