#!/usr/bin/env node
import { createMcpServer } from './service.js'
import { createApp } from './app.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'


const PORT = process.env.PORT || 3000

const { server, setupServer } = createMcpServer()

// 检查是否使用stdio模式
const useStdio = process.argv.includes('--stdio')

if (useStdio) {
  // stdio模式
  const transport = new StdioServerTransport()
  server.connect(transport)
    .then(() => {
      console.error('MCP server is running on stdio')
    })
    .catch((error) => {
      console.error('Failed to set up the server:', error)
      process.exit(1)
    })
} else {
  // HTTP模式
  const app = createApp(server)
  setupServer()
    .then(() => {
      app.listen(PORT, () => {
        console.info(`MCP server is running on port ${PORT}`)
      })
    })
    .catch((error) => {
      console.error('Failed to set up the server:', error)
      process.exit(1)
    })
}