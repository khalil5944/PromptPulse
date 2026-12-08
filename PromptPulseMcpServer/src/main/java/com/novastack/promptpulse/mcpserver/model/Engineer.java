package com.novastack.promptpulse.mcpserver.model;

import java.util.ArrayList;
import java.util.List;
import java.util.ArrayList;

import jakarta.persistence.*;

@Entity
@Table(name = "engineers")
public class Engineer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String team;

    @Column(name = "monthly_token_limit", nullable = false)
    private Long monthlyTokenLimit;

    @Column(nullable = false)
    private boolean active = true;

    @OneToMany(mappedBy = "engineer")
    private List<UsageLog> usageLogs = new ArrayList<>();

    @ManyToMany
@JoinTable(
    name = "engineer_models",
    joinColumns = @JoinColumn(name = "engineer_id"),
    inverseJoinColumns = @JoinColumn(name = "model_id")
)
private List<LlmModel> models = new ArrayList<>();

    // Constructeur vide obligatoire pour JPA
    public Engineer() {
    }

    // Constructeur avec paramètres
    public Engineer(String fullName, String team, Long monthlyTokenLimit) {
        this.fullName = fullName;
        this.team = team;
        this.monthlyTokenLimit = monthlyTokenLimit;
        this.active = true;
    }

    // Getters et Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public Long getMonthlyTokenLimit() {
        return monthlyTokenLimit;
    }

    public void setMonthlyTokenLimit(Long monthlyTokenLimit) {
        this.monthlyTokenLimit = monthlyTokenLimit;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
    public List<UsageLog> getUsageLogs() {
        return usageLogs;
    }

    public void setUsageLogs(List<UsageLog> usageLogs) {
        this.usageLogs = usageLogs;
    }
    public List<LlmModel> getModels() {
    return models;
}

public void setModels(List<LlmModel> models) {
    this.models = models;
}
}