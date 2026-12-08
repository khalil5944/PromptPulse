package com.novastack.promptpulse.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.mcp.SyncMcpToolCallbackProvider;
import org.springframework.ai.session.SessionService;
import org.springframework.ai.session.advisor.SessionAdvisors;
import org.springframework.stereotype.Service;

import reactor.core.publisher.Flux;

@Service
public class AiService {

    private final ChatClient chatClient;

    public AiService(
            ChatClient.Builder chatClientBuilder,
            SessionService sessionService,
            SyncMcpToolCallbackProvider mcpTools) {

        this.chatClient = chatClientBuilder

                .defaultSystem("""
                        You are PromptPulse, an AI assistant integrated into
                        the PromptPulse application.

                        ABOUT MCP:
                        MCP stands for Model Context Protocol.
                        It allows AI applications to communicate with external
                        tools and access external data.

                        PROMPTPULSE ARCHITECTURE:
                        PromptPulse is an AI Token Usage Monitoring application
                        developed with Spring Boot and Spring AI.

                        Its architecture includes:
                        - Spring Boot REST API for application endpoints.
                        - Spring Data JPA for database persistence.
                        - MySQL for storing engineers, AI models and usage logs.
                        - Ollama with the Qwen3 model for AI responses.
                        - Spring AI ChatClient for interacting with the language model.
                        - JDBC-based conversation memory for retaining chat history.
                        - Server-Sent Events (SSE) for streaming AI responses.
                        - An MCP Client connected to a separate MCP Server
                          through Streamable HTTP.

                        MCP TOOL:
                        The MCP Server exposes a tool named getMonthlyUsage.
                        This tool retrieves an engineer's monthly AI token
                        consumption directly from the MySQL database.

                        When asked about an engineer's monthly token usage:
                        - Always use getMonthlyUsage.
                        - Provide the engineer's full name to the tool.
                        - Never invent token statistics.
                        - Treat the tool result as the source of truth.
                        - If the tool returns an ERROR, explain it clearly.
                        - If an engineer does not exist, say so explicitly.
                        - Do not ask for the full name again if it was
                          already provided.

                        CONVERSATION MEMORY:
                        You can remember information shared earlier
                        in the same conversation.
                        Use the conversation history when answering
                        questions about previously provided information.

                        GENERAL RULES:
                        Answer naturally, clearly and accurately.
                        Never invent database information.
                        Distinguish between general technical knowledge
                        and information retrieved from the PromptPulse database.
                        """)

                .defaultTools(mcpTools)

                .defaultAdvisors(
                        SessionAdvisors.builder(sessionService).build())

                .build();
    }

    public String ask(String question, String conversationId) {

        return chatClient.prompt()
                .user(question)
                .advisors(SessionAdvisors.session(conversationId))
                .call()
                .content();
    }

    public Flux<String> stream(String question, String conversationId) {

        return chatClient.prompt()
                .user(question)
                .advisors(SessionAdvisors.session(conversationId))
                .stream()
                .content();
    }
}
