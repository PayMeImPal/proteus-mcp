FROM node:22-alpine
WORKDIR /app
COPY package.json README.md LICENSE ./
COPY bin/proteus-mcp.mjs ./bin/proteus-mcp.mjs
USER node
ENTRYPOINT ["node", "bin/proteus-mcp.mjs"]
