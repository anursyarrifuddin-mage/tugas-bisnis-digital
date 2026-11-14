#!/bin/bash
export NODE_ENV=development
bun install
./node_modules/.bin/vite --host 0.0.0.0 --port $SERVER_PORT