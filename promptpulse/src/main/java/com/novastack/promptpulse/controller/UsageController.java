package com.novastack.promptpulse.controller;

import com.novastack.promptpulse.dto.UsageRequest;
import com.novastack.promptpulse.dto.UsageResponse;
import com.novastack.promptpulse.model.UsageLog;
import com.novastack.promptpulse.service.UsageService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/usages")
public class UsageController {

    private final UsageService usageService;

    public UsageController(UsageService usageService) {
        this.usageService = usageService;
    }

    @GetMapping
    public List<UsageResponse> getAllUsages() {
        return usageService.getAllUsages();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UsageResponse recordUsage(@RequestBody UsageRequest request) {

        UsageLog savedUsage = usageService.recordUsage(
                request.engineerId(),
                request.modelId(),
                request.inputTokens(),
                request.outputTokens(),
                request.purpose()
        );

        return new UsageResponse(
                savedUsage.getId(),
                savedUsage.getEngineer().getFullName(),
                savedUsage.getLlmModel().getModelName(),
                savedUsage.getInputTokens(),
                savedUsage.getOutputTokens(),
                savedUsage.getPurpose(),
                savedUsage.getUsedAt()
        );
    }
}