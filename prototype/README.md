# Protótipo - Escritório de Arquitetura

Run rápido localmente:

1. Abra um terminal e vá para `d:/VENDAS/PROTÓTIPO ARQUITETOS/prototype/backend`
2. Compile e gere o jar:

```bash
mvn package
```

3. Execute:

```bash
java -jar target/arquitetura-prototipo-1.0.0.jar
```

4. Abra `http://localhost:8080` no navegador.

Observações:
- O servidor serve imagens a partir de `d:/VENDAS/PROTÓTIPO ARQUITETOS/`. Se seu workspace estiver em outro caminho, atualize a constante `IMAGES_DIR` em `prototype/backend/src/main/java/com/prototype/Server.java`.
- O chat é uma IA simples com respostas baseadas em palavras-chave.

Endpoints adicionais:
- `POST /api/contact` recebe JSON com o briefing (type, location, start, budget, message, email, phone) e salva em `prototype/backend/contacts.txt`.

Teste rápido local:

```bash
# Build
mvn package

# Run
java -jar target/arquitetura-prototipo-1.0.0.jar

# Abra no navegador
http://localhost:8080
```
