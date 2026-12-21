package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.ProductQuestionDTO;
import com.lunarcana.lunarcana.dto.QuestionRequestDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.ProductQuestionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ProductQuestionController {

    private final ProductQuestionService questionService;

    public ProductQuestionController(ProductQuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping("/api/products/{productId}/questions")
    public List<ProductQuestionDTO> getQuestions(@PathVariable Long productId) {
        return questionService.getQuestionsForProduct(productId);
    }

    @PostMapping("/api/products/{productId}/questions")
    public ResponseEntity<ProductQuestionDTO> ask(@AuthenticationPrincipal AuthUser user,
                                                  @PathVariable Long productId,
                                                  @Valid @RequestBody QuestionRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(questionService.askQuestion(user.id(), productId, request.getText()));
    }

    @GetMapping("/api/admin/questions")
    public List<ProductQuestionDTO> allQuestions(@RequestParam(defaultValue = "false") boolean unanswered) {
        return questionService.getAllQuestions(unanswered);
    }

    @PutMapping("/api/admin/questions/{questionId}/answer")
    public ProductQuestionDTO answer(@AuthenticationPrincipal AuthUser admin,
                                     @PathVariable Long questionId,
                                     @Valid @RequestBody QuestionRequestDTO request) {
        return questionService.answerQuestion(admin.id(), questionId, request.getText());
    }
}
