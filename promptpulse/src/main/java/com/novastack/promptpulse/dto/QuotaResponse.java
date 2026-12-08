package com.novastack.promptpulse.dto;

public record QuotaResponse(
        Long engineerId,
        String engineerName,
        Long monthlyTokenLimit,
        Long tokensUsed,
        Long remainingTokens,
        double usagePercentage,
        String status
) {
}