package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.ProductQuestionDTO;
import com.lunarcana.lunarcana.entity.Product;
import com.lunarcana.lunarcana.entity.ProductQuestion;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.ProductQuestionRepository;
import com.lunarcana.lunarcana.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProductQuestionService {

    private final ProductQuestionRepository questionRepository;
    private final UserRepository userRepository;
    private final ProductService productService;

    public ProductQuestionService(ProductQuestionRepository questionRepository,
                                  UserRepository userRepository,
                                  ProductService productService) {
        this.questionRepository = questionRepository;
        this.userRepository = userRepository;
        this.productService = productService;
    }

    /** Ürün sayfasında herkese görünen soru-cevap listesi */
    @Transactional(readOnly = true)
    public List<ProductQuestionDTO> getQuestionsForProduct(Long productId) {
        productService.findProduct(productId); // ürün yoksa 404
        return questionRepository.findByProductIdOrderByCreatedAtDesc(productId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    /** Giriş yapmış kullanıcı bir ürün hakkında soru sorar */
    @Transactional
    public ProductQuestionDTO askQuestion(Long userId, Long productId, String text) {
        User user = findUser(userId);
        Product product = productService.findProduct(productId);

        ProductQuestion question = new ProductQuestion();
        question.setUser(user);
        question.setProduct(product);
        question.setQuestion(text.trim());

        return toDTO(questionRepository.save(question));
    }

    /** Admin paneli: tüm sorular veya sadece cevap bekleyenler */
    @Transactional(readOnly = true)
    public List<ProductQuestionDTO> getAllQuestions(boolean onlyUnanswered) {
        List<ProductQuestion> list = onlyUnanswered
                ? questionRepository.findByAnswerIsNullOrderByCreatedAtAsc()
                : questionRepository.findAllByOrderByCreatedAtDesc();
        return list.stream().map(this::toDTO).toList();
    }

    /** Admin bir soruyu cevaplar (veya cevabını günceller) */
    @Transactional
    public ProductQuestionDTO answerQuestion(Long adminId, Long questionId, String answer) {
        ProductQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + questionId));

        question.setAnswer(answer.trim());
        question.setAdmin(findUser(adminId));
        question.setAnsweredAt(LocalDateTime.now());

        return toDTO(questionRepository.save(question));
    }

    private User findUser(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private ProductQuestionDTO toDTO(ProductQuestion q) {
        ProductQuestionDTO dto = new ProductQuestionDTO(
                q.getId(),
                q.getUser().getId(),
                q.getProduct().getId(),
                q.getQuestion(),
                q.getAnswer(),
                q.getAdmin() == null ? null : q.getAdmin().getId(),
                q.getCreatedAt(),
                q.getAnsweredAt());
        dto.setUsername(q.getUser().getUsername());
        dto.setProductName(q.getProduct().getName());
        return dto;
    }
}
