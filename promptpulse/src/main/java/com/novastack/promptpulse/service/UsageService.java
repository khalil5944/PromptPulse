
package com.novastack.promptpulse.service;

import com.novastack.promptpulse.model.Engineer;
import com.novastack.promptpulse.model.LlmModel;
import com.novastack.promptpulse.model.UsageLog;

import com.novastack.promptpulse.repository.EngineerRepository;
import com.novastack.promptpulse.repository.LlmModelRepository;
import com.novastack.promptpulse.repository.UsageLogRepository;

import com.novastack.promptpulse.dto.QuotaResponse;
import com.novastack.promptpulse.dto.UsageResponse;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class UsageService {

    private final EngineerRepository engineerRepository;
    private final LlmModelRepository llmModelRepository;
    private final UsageLogRepository usageLogRepository;

    public UsageService(
            EngineerRepository engineerRepository,
            LlmModelRepository llmModelRepository,
            UsageLogRepository usageLogRepository) {

        this.engineerRepository = engineerRepository;
        this.llmModelRepository = llmModelRepository;
        this.usageLogRepository = usageLogRepository;
    }

    @Transactional
    public UsageLog recordUsage(
            Long engineerId,
            Long modelId,
            Integer inputTokens,
            Integer outputTokens,
            String purpose) {

        // 1. Validate IDs
        if (engineerId == null || modelId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Engineer ID and Model ID are required.");
        }

        // 2. Validate token quantities
        if (inputTokens == null || outputTokens == null
                || inputTokens < 0 || outputTokens < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Token quantities must be non-negative.");
        }

        // 3. Validate purpose
        if (purpose == null || purpose.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Purpose cannot be empty.");
        }

        // 4. Find engineer
        Engineer engineer = engineerRepository.findById(engineerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Engineer not found."));

        // 5. Find model
        LlmModel model = llmModelRepository.findById(modelId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Model not found."));

        // 6. Verify active status
        if (!engineer.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Engineer is not active.");
        }

        if (!model.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Model is not active.");
        }

        // 7. Save usage
        UsageLog usageLog = new UsageLog(
                engineer,
                model,
                inputTokens,
                outputTokens,
                purpose,
                LocalDateTime.now());

        return usageLogRepository.save(usageLog);
    }

    public List<UsageResponse> getAllUsages() {
        return usageLogRepository.findAll()
                .stream()
                .map(usage -> new UsageResponse(
                        usage.getId(),
                        usage.getEngineer().getFullName(),
                        usage.getLlmModel().getModelName(),
                        usage.getInputTokens(),
                        usage.getOutputTokens(),
                        usage.getPurpose(),
                        usage.getUsedAt()))
                .toList();
    }

    public QuotaResponse getEngineerQuota(Long engineerId) {

        Engineer engineer = engineerRepository.findById(engineerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Engineer not found."));

        LocalDate today = LocalDate.now();

        LocalDateTime startDate = today.withDayOfMonth(1).atStartOfDay();

        LocalDateTime endDate = today.withDayOfMonth(1)
                .plusMonths(1)
                .atStartOfDay();

        Long tokensUsed = usageLogRepository.calculateMonthlyUsage(
                engineerId,
                startDate,
                endDate);

        Long monthlyLimit = engineer.getMonthlyTokenLimit();

        Long remainingTokens = Math.max(0L, monthlyLimit - tokensUsed);

        double percentage = monthlyLimit > 0
                ? (tokensUsed * 100.0) / monthlyLimit
                : 0.0;

        String status;

        if (percentage >= 100) {
            status = "Quota reached";
        } else if (percentage >= 80) {
            status = "Near limit";
        } else {
            status = "Normal";
        }

        return new QuotaResponse(
                engineer.getId(),
                engineer.getFullName(),
                monthlyLimit,
                tokensUsed,
                remainingTokens,
                percentage,
                status);
    }
}
