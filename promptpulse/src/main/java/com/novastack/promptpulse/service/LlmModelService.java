package com.novastack.promptpulse.service;

import com.novastack.promptpulse.model.LlmModel;
import com.novastack.promptpulse.repository.LlmModelRepository;

import org.springframework.stereotype.Service;

import java.util.List;

import com.novastack.promptpulse.dto.ModelResponse;

@Service
public class LlmModelService {

    private final LlmModelRepository llmModelRepository;

    public LlmModelService(LlmModelRepository llmModelRepository) {
        this.llmModelRepository = llmModelRepository;
    }
    // Récupérer tous les modèles
public List<ModelResponse> getAllModels() {
    return llmModelRepository.findAll()
            .stream()
            .map(model -> new ModelResponse(
                    model.getId(),
                    model.getProvider(),
                    model.getModelName(),
                    model.isActive()
            ))
            .toList();
}

// Récupérer un modèle par son ID
public LlmModel getModelById(Long id) {
    return llmModelRepository.findById(id)
            .orElseThrow(() -> new RuntimeException(
                    "Model not found with id: " + id
            ));
}

// Ajouter un modèle
public LlmModel createModel(LlmModel model) {
    return llmModelRepository.save(model);
}

// Modifier un modèle
public LlmModel updateModel(Long id, LlmModel updatedModel) {
    LlmModel existingModel = getModelById(id);

    existingModel.setProvider(updatedModel.getProvider());
    existingModel.setModelName(updatedModel.getModelName());
    existingModel.setActive(updatedModel.isActive());

    return llmModelRepository.save(existingModel);
}

// Supprimer un modèle
public void deleteModel(Long id) {
    LlmModel model = getModelById(id);
    llmModelRepository.delete(model);
}

}