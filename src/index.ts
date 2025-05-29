import { createMcpServer } from './service.js'
import { createApp } from './app.js'


const PORT = process.env.PORT || 3000

const { server, setupServer } = createMcpServer()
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