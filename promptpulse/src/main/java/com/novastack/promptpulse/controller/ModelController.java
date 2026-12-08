package com.novastack.promptpulse.controller;

import com.novastack.promptpulse.dto.ModelResponse;
import com.novastack.promptpulse.service.LlmModelService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/models")
public class ModelController {

    private final LlmModelService llmModelService;

    public ModelController(LlmModelService llmModelService) {
        this.llmModelService = llmModelService;
    }

    @GetMapping
    public List<ModelResponse> getAllModels() {
        return llmModelService.getAllModels();
    }
}