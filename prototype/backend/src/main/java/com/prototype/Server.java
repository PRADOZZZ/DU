package com.prototype;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLConnection;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.stream.Collectors;

public class Server {
    // Ajuste este caminho se o workspace estiver em outro local
    private static final String IMAGES_DIR = "d:/VENDAS/PROTÓTIPO ARQUITETOS/";
    private static final String FRONTEND_DIR = "d:/VENDAS/PROTÓTIPO ARQUITETOS/prototype/frontend/";

    public static void main(String[] args) throws Exception {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/", new StaticHandler(FRONTEND_DIR));
        server.createContext("/assets/", new StaticHandler(FRONTEND_DIR));
        server.createContext("/images/", new ImagesHandler(IMAGES_DIR));
        server.createContext("/api/chat", new ChatHandler());
        server.createContext("/api/contact", new ContactHandler());
        server.setExecutor(null);
        System.out.println("Servidor iniciado em http://localhost:8080");
        server.start();
    }

    static class StaticHandler implements HttpHandler {
        private final Path base;

        StaticHandler(String baseDir) {
            this.base = Paths.get(baseDir).toAbsolutePath().normalize();
        }

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String uri = exchange.getRequestURI().getPath();
            String rel = uri.equals("/") ? "index.html" : uri.substring(1);
            Path file = base.resolve(rel).normalize();
            if (!file.startsWith(base) || !Files.exists(file) || Files.isDirectory(file)) {
                byte[] notFound = "404 Not Found".getBytes(StandardCharsets.UTF_8);
                exchange.sendResponseHeaders(404, notFound.length);
                exchange.getResponseBody().write(notFound);
                exchange.close();
                return;
            }
            String mime = URLConnection.guessContentTypeFromName(file.toString());
            if (mime == null) mime = "application/octet-stream";
            exchange.getResponseHeaders().set("Content-Type", mime + "; charset=utf-8");
            byte[] bytes = Files.readAllBytes(file);
            exchange.sendResponseHeaders(200, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        }
    }

    static class ImagesHandler implements HttpHandler {
        private final Path imagesBase;

        ImagesHandler(String imagesDir) {
            this.imagesBase = Paths.get(imagesDir).toAbsolutePath().normalize();
        }

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String uri = exchange.getRequestURI().getPath(); // /images/FILENAME
            String rel = uri.replaceFirst("/images/", "");
            Path file = imagesBase.resolve(rel).normalize();
            if (!file.startsWith(imagesBase) || !Files.exists(file) || Files.isDirectory(file)) {
                byte[] notFound = "404 Not Found".getBytes(StandardCharsets.UTF_8);
                exchange.sendResponseHeaders(404, notFound.length);
                exchange.getResponseBody().write(notFound);
                exchange.close();
                return;
            }
            String mime = URLConnection.guessContentTypeFromName(file.toString());
            if (mime == null) mime = "application/octet-stream";
            exchange.getResponseHeaders().set("Content-Type", mime);
            byte[] bytes = Files.readAllBytes(file);
            exchange.sendResponseHeaders(200, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        }
    }

    static class ChatHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(405, -1);
                return;
            }
            String body;
            try (InputStream is = exchange.getRequestBody()) {
                body = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))
                        .lines().collect(Collectors.joining("\n"));
            }
            String message = extractMessage(body);
            String reply = generateReply(message);
            String json = "{\"reply\": \"" + escapeJson(reply) + "\"}";
            Headers h = exchange.getResponseHeaders();
            h.set("Content-Type", "application/json; charset=utf-8");
            byte[] out = json.getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(200, out.length);
            exchange.getResponseBody().write(out);
            exchange.close();
        }

        private String extractMessage(String body) {
            // espera JSON simples: {"message":"..."}
            int i = body.indexOf("\"message\"");
            if (i >= 0) {
                int colon = body.indexOf(':', i);
                if (colon >= 0) {
                    String after = body.substring(colon + 1).trim();
                    if (after.startsWith("\"")) {
                        int end = after.indexOf('\"', 1);
                        if (end > 0) return after.substring(1, end);
                    }
                }
            }
            return body;
        }

        private String generateReply(String message) {
            if (message == null || message.trim().isEmpty()) return defaultReply();
            String m = normalize(message);

            if (m.matches(".*\\b(oi|ola|olá|bom dia|boa tarde|boa noite|hey)\\b.*"))
                return "Olá! Sou a assistente do Atelier Numa. Posso explicar nosso processo, prazos ou montar sua ficha de atendimento.";

            if (m.matches(".*\\b(processo|etapas?|como funciona|metodologia)\\b.*"))
                return "Trabalhamos em 4 etapas: Briefing, Estudo preliminar, Projeto executivo e Acompanhamento de obra. Cada fase só avança com sua aprovação.";

            if (m.matches(".*\\b(prazo|tempo|demora|quanto tempo|duracao|duração)\\b.*"))
                return "Em média: estudo preliminar de 4 a 8 semanas e projeto executivo de 8 a 16 semanas. O prazo exato depende do escopo — registramos sua urgência na ficha.";

            if (m.matches(".*\\b(valor|preço|preco|custo|orçamento|orcamento|investimento|quanto custa)\\b.*"))
                return "O investimento é personalizado conforme metragem e complexidade. Após sua ficha, agendamos uma conversa para apresentar proposta sem compromisso.";

            if (m.matches(".*\\b(residencial|casa|apartamento|sobrado)\\b.*"))
                return "Projetos residenciais são nossa especialidade — do conceito à especificação de interiores, com foco em luz e materialidade atemporal.";

            if (m.matches(".*\\b(comercial|loja|escritorio|escritório|clinica|clínica)\\b.*"))
                return "Em projetos comerciais equilibramos identidade de marca, fluxo de pessoas e normas técnicas.";

            if (m.matches(".*\\b(interior|decoração|decoracao|reforma)\\b.*"))
                return "Em interiores e reformas priorizamos marcenaria, iluminação e paleta de materiais alinhada ao conceito.";

            if (m.matches(".*\\b(plantas?|planta baixa)\\b.*"))
                return "As plantas organizam os ambientes e o fluxo do projeto. No executivo entregamos plantas, cortes e detalhes para aprovação e obra.";

            if (m.matches(".*\\b(materiais?|madeira|pedra|acabamento)\\b.*"))
                return "Trabalhamos com materialidade honesta: madeira, pedras naturais, concreto e metais. A escolha depende do conceito e da manutenção desejada.";

            if (m.matches(".*\\b(sustentavel|sustentável|energia|ventilação|ventilacao)\\b.*"))
                return "Integramos insolação, ventilação cruzada e especificações eficientes quando o projeto permite.";

            if (m.matches(".*\\b(cau|prefeitura|aprovacao|aprovação|legal)\\b.*"))
                return "O escritório está registrado no CAU/SP e orientamos sobre aprovações na prefeitura quando necessário.";

            if (m.matches(".*\\b(endereco|endereço|onde fica|localização|localizacao|jardins)\\b.*"))
                return "Estamos na Rua Oscar Freire, 1200 — Jardins, São Paulo. Atendemos capital e região metropolitana.";

            if (m.matches(".*\\b(whatsapp|telefone|contato|falar|agendar|marcar|reunião|reuniao)\\b.*"))
                return "Você pode montar sua ficha aqui no chat ou falar direto no WhatsApp (11) 94105-5353. A equipe responde em horário comercial.";

            if (m.matches(".*\\b(ficha|briefing|começar|comecar|contratar|iniciar projeto)\\b.*"))
                return "Ótimo! Monte sua ficha pelo botão 'Montar minha ficha' — em poucos passos tudo vai formatado para nossa equipe.";

            if (m.matches(".*\\b(estilo|moderno|minimalista|contemporaneo|contemporâneo|classico|clássico)\\b.*"))
                return "Não seguimos modismos: buscamos linguagem atemporal alinhada ao seu perfil e ao contexto do imóvel. Referências visuais ajudam muito no briefing.";

            if (m.matches(".*\\b(portfolio|portfólio|projetos|obras)\\b.*"))
                return "No site, na seção Portfólio, você encontra estudos de caso residenciais, comerciais e de interiores.";

            return defaultReply();
        }

        private String normalize(String s) {
            return s.toLowerCase()
                    .replace("á","a").replace("à","a").replace("ã","a")
                    .replace("é","e").replace("ê","e")
                    .replace("í","i")
                    .replace("ó","o").replace("ô","o").replace("õ","o")
                    .replace("ú","u").replace("ç","c");
        }

        private String defaultReply() {
            return "Posso ajudar com processo, prazos, investimento ou montar sua ficha de atendimento. O que gostaria de saber?";
        }

        private String escapeJson(String s) {
            return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n");
        }
    }

    static class ContactHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(405, -1);
                return;
            }
            String body;
            try (InputStream is = exchange.getRequestBody()) {
                body = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))
                        .lines().collect(Collectors.joining("\n"));
            }
            // grava em arquivo simples com timestamp
            String outLine = Instant.now().toString() + "\t" + body.replaceAll("\n"," ") + System.lineSeparator();
            Path out = Paths.get("d:/VENDAS/PROTÓTIPO ARQUITETOS/prototype/backend/contacts.txt");
            Files.write(out, outLine.getBytes(StandardCharsets.UTF_8), StandardOpenOption.CREATE, StandardOpenOption.APPEND);
            String json = "{\"status\":\"ok\"}";
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            byte[] outb = json.getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(200, outb.length);
            exchange.getResponseBody().write(outb);
            exchange.close();
        }
    }
}
