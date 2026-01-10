#!/bin/sh
set -e

# Buscar server.js en diferentes ubicaciones posibles
if [ -f "server.js" ]; then
  echo "✅ Encontrado server.js en la raíz"
  exec node server.js
elif [ -f "my-v0-project/server.js" ]; then
  echo "✅ Encontrado server.js en my-v0-project/"
  cd my-v0-project
  exec node server.js
else
  echo "🔍 Buscando server.js..."
  SERVER=$(find . -name "server.js" -type f | head -1)
  if [ -n "$SERVER" ]; then
    echo "✅ Encontrado server.js en: $SERVER"
    exec node "$SERVER"
  else
    echo "❌ Error: No se encontró server.js"
    ls -la
    exit 1
  fi
fi
