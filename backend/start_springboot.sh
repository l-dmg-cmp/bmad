#!/bin/bash

PORT=8083

# Procura o PID na porta usando netstat
PID=$(netstat -ano | grep ":$PORT" | awk '{print $5}' | head -n1)

if [ -n "$PID" ]; then
  echo "Matando processo na porta $PORT (PID=$PID)..."
  taskkill //PID $PID //F >/nul 2>&1
else
  echo "Nenhum processo rodando na porta $PORT."
fi

echo "Iniciando aplicação com Maven..."
mvn spring-boot:run &

# Aguarda 15 segundos e sai sem matar o Maven
sleep 15
echo "Encerrando script após 15s (Maven continua rodando)..."
exit 0
