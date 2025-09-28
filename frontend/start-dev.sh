#!/bin/bash

# Set environment variables to avoid file watcher issues
export WATCHPACK_POLLING=true
export CHOKIDAR_USEPOLLING=true
export FAST_REFRESH=false
export GENERATE_SOURCEMAP=false

# Start the React development server
npm start
