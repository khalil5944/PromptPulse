package com.novastack.promptpulse.mcpserver.tools;

import com.novastack.promptpulse.mcpserver.repository.MonthlyUsageRepository;

import org.springframework.ai.mcp.annotation.McpTool;
import org.springframework.ai.mcp.annotation.McpToolParam;
import org.springframework.stereotype.Component;

@Component
public class MonthlyUsageTools {

    private final MonthlyUsageRepository repository;

    public MonthlyUsageTools(MonthlyUsageRepository repository) {
        this.repository = repository;
    }

    @McpTool(
        name = "getMonthlyUsage",
        description = "Get the total number of AI tokens consumed by an engineer during the current month. Check whether the engineer exists before returning usage.",
        annotations = @McpTool.McpAnnotations(
            readOnlyHint = true,
            destructiveHint = false,
            idempotentHint = true
        )
    )
    public String getMonthlyUsage(
            @McpToolParam(
                description = "The engineer's full name",
                required = true
            )
            String engineerName) {

        if (engineerName == null || engineerName.isBlank()) {
            return "ERROR: Engineer name must not be empty.";
        }

        if (!repository.engineerExists(engineerName)) {
            return "ERROR: No engineer found with the name: "
                    + engineerName;
        }

        Long total = repository.calculateMonthlyUsage(engineerName);

        return "Engineer: " + engineerName
                + "\nTotal tokens consumed this month: " + total;
    }
    @McpTool(
    name = "getEngineerQuota",
    description = "Get an engineer's monthly token quota, tokens consumed, remaining tokens, usage percentage and quota status.",
    annotations = @McpTool.McpAnnotations(
        readOnlyHint = true,
        destructiveHint = false,
        idempotentHint = true
    )
)
public String getEngineerQuota(
        @McpToolParam(
            description = "The engineer's full name",
            required = true
        )
        String engineerName) {

    if (engineerName == null || engineerName.isBlank()) {
        return "ERROR: Engineer name must not be empty.";
    }

    if (!repository.engineerExists(engineerName)) {
        return "ERROR: No engineer found with the name: " + engineerName;
    }

    var quota = repository.calculateEngineerQuota(engineerName);

    long monthlyLimit = ((Number) quota.get("monthly_limit")).longValue();
    long tokensUsed = ((Number) quota.get("tokens_used")).longValue();

    long remainingTokens = Math.max(0, monthlyLimit - tokensUsed);

    double usagePercentage = monthlyLimit > 0
            ? (double) tokensUsed / monthlyLimit * 100
            : 0;

    String status = usagePercentage >= 100
            ? "Quota reached"
            : usagePercentage >= 80
                ? "Near limit"
                : "Normal";

    return """
        Engineer: %s
        Monthly quota: %d tokens
        Tokens consumed: %d
        Remaining tokens: %d
        Usage percentage: %.2f%%
        Status: %s
        """.formatted(
            quota.get("engineer_name"),
            monthlyLimit,
            tokensUsed,
            remainingTokens,
            usagePercentage,
            status
        );
}
}
