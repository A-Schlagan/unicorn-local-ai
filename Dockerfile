# Basisimage von Ollama
FROM ollama/ollama:latest

# Starte Ollama Server und lade das Modell automatisch
ENTRYPOINT ["/bin/sh", "-c", "\
ollama serve & \
until ollama list > /dev/null 2>&1; do sleep 1; done; \
ollama pull qwen2.5:7b; \
wait \
"]