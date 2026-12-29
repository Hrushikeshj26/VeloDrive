#!/usr/bin/env bash
# Starts a lightweight MongoDB instance for local development
# (no sudo / system service required).
set -e

DATA_DIR="$HOME/.local/share/velodrive-mongodb"
LOG_DIR="$HOME/.local/state/velodrive-mongodb"
LOG_FILE="$LOG_DIR/mongod.log"

mkdir -p "$DATA_DIR" "$LOG_DIR"

if mongosh --quiet --eval "db.runCommand({ ping: 1 })" >/dev/null 2>&1; then
  echo "MongoDB is already running on 127.0.0.1:27017"
  exit 0
fi

mongod --dbpath "$DATA_DIR" --logpath "$LOG_FILE" --bind_ip 127.0.0.1 --port 27017 --fork
echo "MongoDB started. Data: $DATA_DIR"
