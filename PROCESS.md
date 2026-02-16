# PROCESS.md

## What I built
I built a simple MCP (Model Context Protocol) server using Node.js that adds two tools to Claude Code: save_snippet and list_snippets. The save_snippet tool lets Claude save a code snippet to a local file with a chosen name and language, and the list_snippets tool returns all saved snippets from a folder. I chose this idea because it is simple, practical, and helped me understand how MCP tools connect AI assistants to real functionality on my computer. I also created a local folder to store snippets so the tools would have persistent data.

## How Claude Code helped
Claude Code helped me scaffold the MCP server by generating a basic index.js file and explaining what each part of the server does. For example, I asked Claude to create a simple MCP server with two tools, and it gave me starter code that I could customize. Claude also helped debug import errors when Node.js could not find the MCP SDK module. Another helpful prompt was asking Claude to explain what each error message meant and how to fix my package.json configuration.

## Debugging journey
I ran into multiple setup issues while building the server. At first, Node could not find my index.js file because I was running the command from the wrong directory. Later, I got an error saying the @modelcontextprotocol/sdk module could not be found, even though it was installed. I learned that this was caused by a module resolution issue and fixed it by adjusting my package.json and import style to match the SDK. I also had issues connecting the server to Claude Code because my .mcp.json file was in the wrong folder. After moving it to the correct Claude Code config directory and restarting Claude Code completely, the tools appeared and worked correctly.

## How MCP works
MCP works by running a local server process that exposes tools and resources over a standard protocol. AI coding tools like Claude Code can connect to this server using stdio and discover the available tools. When the user asks Claude to use a tool, Claude sends structured input to the MCP server, the server runs the tool handler function, and the result is sent back to Claude. Because MCP is an open standard, the same server can be used by different AI tools like Claude Code, Cursor, or Windsurf without changing the server code.

## What I’d do differently
If I were to do this again, I would start by carefully reading the MCP setup instructions and configuration paths before writing any code. Most of my time was spent debugging setup and configuration issues rather than the actual server logic. Next time, I would also start with a very minimal server first, confirm it connects to Claude Code, and then add tools incrementally. This would help isolate errors earlier and make debugging easier.
