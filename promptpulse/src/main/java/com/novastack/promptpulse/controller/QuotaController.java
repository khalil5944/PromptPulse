package com.novastack.promptpulse.controller;

import com.novastack.promptpulse.dto.QuotaResponse;
import com.novastack.promptpulse.service.UsageService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/engineers")
public class QuotaController {

    private final UsageService usageService;

    public QuotaController(UsageService usageService) {
        this.usageService = usageService;
    }

    @GetMapping("/{id}/quota")
    public QuotaResponse getEngineerQuota(@PathVariable Long id) {
        return usageService.getEngineerQuota(id);
    }
}