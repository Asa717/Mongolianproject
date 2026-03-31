package com.translate.controller;

import com.translate.entity.Level;
import com.translate.entity.UserProgress;
import com.translate.entity.Vocabulary;
import com.translate.service.LearningService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/learning")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LearningController {

    private final LearningService learningService;

    @GetMapping(value = "/levels", produces = "application/json;charset=UTF-8")
    public List<Level> getLevels() {
        return learningService.getAllLevels();
    }

    @GetMapping(value = "/levels/{levelId}/vocabularies", produces = "application/json;charset=UTF-8")
    public List<Vocabulary> getVocabularies(@PathVariable Long levelId) {
        return learningService.getVocabulariesByLevel(levelId);
    }

    @GetMapping(value = "/progress", produces = "application/json;charset=UTF-8")
    public Map<String, Object> getProgress(@RequestParam Long userId) {
        return learningService.getUserProgress(userId);
    }

    @PostMapping(value = "/progress", produces = "application/json;charset=UTF-8")
    public UserProgress saveProgress(@RequestBody ProgressRequest request) {
        return learningService.saveProgress(request.getUserId(), request.getLevelId(), request.getScore());
    }

    @Data
    public static class ProgressRequest {
        private Long userId;
        private Long levelId;
        private Integer score;
    }
}
