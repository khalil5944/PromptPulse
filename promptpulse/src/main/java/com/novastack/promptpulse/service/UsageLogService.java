package com.novastack.promptpulse.service;

import com.novastack.promptpulse.model.UsageLog;
import com.novastack.promptpulse.repository.UsageLogRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsageLogService {

    private final UsageLogRepository usageLogRepository;

    public UsageLogService(UsageLogRepository usageLogRepository) {
        this.usageLogRepository = usageLogRepository;
    }
    // Récupérer tous les historiques
public List<UsageLog> getAllUsageLogs() {
    return usageLogRepository.findAll();
}

// Récupérer un historique par son ID
public UsageLog getUsageLogById(Long id) {
    return usageLogRepository.findById(id)
            .orElseThrow(() -> new RuntimeException(
                    "UsageLog not found with id: " + id
            ));
}

// Ajouter un historique
public UsageLog createUsageLog(UsageLog usageLog) {
    return usageLogRepository.save(usageLog);
}

// Supprimer un historique
public void deleteUsageLog(Long id) {
    UsageLog usageLog = getUsageLogById(id);
    usageLogRepository.delete(usageLog);
}

}