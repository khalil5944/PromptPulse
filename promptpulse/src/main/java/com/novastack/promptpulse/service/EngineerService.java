package com.novastack.promptpulse.service;

import com.novastack.promptpulse.model.Engineer;
import com.novastack.promptpulse.repository.EngineerRepository;

import org.springframework.stereotype.Service;

import java.util.List;

import com.novastack.promptpulse.dto.EngineerResponse;

@Service
public class EngineerService {

    private final EngineerRepository engineerRepository;

    public EngineerService(EngineerRepository engineerRepository) {
        this.engineerRepository = engineerRepository;
    }


// Récupérer tous les ingénieurs
public List<EngineerResponse> getAllEngineers() {
    return engineerRepository.findAll()
            .stream()
            .map(engineer -> new EngineerResponse(
                    engineer.getId(),
                    engineer.getFullName(),
                    engineer.getTeam(),
                    engineer.getMonthlyTokenLimit(),
                    engineer.isActive()
            ))
            .toList();
}

// Récupérer un ingénieur par son ID
public Engineer getEngineerById(Long id) {
    return engineerRepository.findById(id)
            .orElseThrow(() -> new RuntimeException(
                    "Engineer not found with id: " + id
            ));
}

// Ajouter un ingénieur
public Engineer createEngineer(Engineer engineer) {
    return engineerRepository.save(engineer);
}

// Modifier un ingénieur
public Engineer updateEngineer(Long id, Engineer updatedEngineer) {
    Engineer existingEngineer = getEngineerById(id);

    existingEngineer.setFullName(updatedEngineer.getFullName());
    existingEngineer.setTeam(updatedEngineer.getTeam());
    existingEngineer.setMonthlyTokenLimit(updatedEngineer.getMonthlyTokenLimit());
    existingEngineer.setActive(updatedEngineer.isActive());

    return engineerRepository.save(existingEngineer);
}

// Supprimer un ingénieur
public void deleteEngineer(Long id) {
    Engineer engineer = getEngineerById(id);
    engineerRepository.delete(engineer);
}

}
