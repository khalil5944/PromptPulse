package com.novastack.promptpulse.mcpserver.repository;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class MonthlyUsageRepository {

    private final JdbcTemplate jdbcTemplate;

    public MonthlyUsageRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public boolean engineerExists(String engineerName) {

        String sql = """
            SELECT COUNT(*)
            FROM engineers
            WHERE LOWER(TRIM(full_name)) = LOWER(TRIM(?))
            """;

        Integer count = jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                engineerName
        );

        return count != null && count > 0;
    }

    public Long calculateMonthlyUsage(String engineerName) {

        String sql = """
            SELECT COALESCE(SUM(u.input_tokens + u.output_tokens), 0)
            FROM usage_logs u
            JOIN engineers e ON u.engineer_id = e.id
            WHERE LOWER(TRIM(e.full_name)) = LOWER(TRIM(?))
            AND u.used_at >= DATE_FORMAT(CURRENT_DATE, '%Y-%m-01')
            AND u.used_at < DATE_FORMAT(
                CURRENT_DATE + INTERVAL 1 MONTH, '%Y-%m-01'
            )
            """;

        return jdbcTemplate.queryForObject(
                sql,
                Long.class,
                engineerName
        );
    }

    public Map<String, Object> calculateEngineerQuota(String engineerName) {

        String sql = """
            SELECT
                e.full_name AS engineer_name,
                e.monthly_token_limit AS monthly_limit,
                COALESCE(SUM(u.input_tokens + u.output_tokens), 0) AS tokens_used
            FROM engineers e
            LEFT JOIN usage_logs u
                ON u.engineer_id = e.id
                AND u.used_at >= DATE_FORMAT(CURRENT_DATE, '%Y-%m-01')
                AND u.used_at < DATE_FORMAT(
                    CURRENT_DATE + INTERVAL 1 MONTH, '%Y-%m-01'
                )
            WHERE LOWER(TRIM(e.full_name)) = LOWER(TRIM(?))
            GROUP BY e.id, e.full_name, e.monthly_token_limit
            """;

        return jdbcTemplate.queryForMap(sql, engineerName);
    }
}
