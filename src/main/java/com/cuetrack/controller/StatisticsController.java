package com.cuetrack.controller;

import com.cuetrack.service.StatisticsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/statistics")
public class StatisticsController {

    private final StatisticsService statisticsService;

    // Constructor
    public StatisticsController(
            StatisticsService statisticsService) {

        this.statisticsService = statisticsService;
    }

    // Retrieves calculated game statistics
    @GetMapping("/games")
    public StatisticsService.GameStatistics getGameStatistics() {

        return statisticsService.getGameStatistics();
    }

    // Retrieves calculated practice statistics
    @GetMapping("/practice")
    public StatisticsService.PracticeStatistics getPracticeStatistics() {

        return statisticsService.getPracticeStatistics();
    }
}