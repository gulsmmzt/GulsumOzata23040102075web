package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.ReadingRequestDTO;
import com.lunarcana.lunarcana.dto.ReadingResponseDTO;
import com.lunarcana.lunarcana.entity.TarotReading;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.exception.BadRequestException;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.TarotReadingRepository;
import com.lunarcana.lunarcana.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Service
public class TarotReadingService {

    /** Açılım türleri: ad ve coin ücreti backend'de tanımlı (kullanıcı değiştiremez) */
    private record Spread(String name, int cost, int cardCount) {
    }

    private static final Map<String, Spread> SPREADS = Map.of(
            "single", new Spread("Single Card", 5, 1),
            "three", new Spread("Three Card Reading", 12, 3),
            "seven", new Spread("Seven Card Reading", 25, 7),
            "celtic", new Spread("Celtic Cross", 40, 10));

    private final TarotReadingRepository readingRepository;
    private final UserRepository userRepository;
    private final WalletService walletService;

    public TarotReadingService(TarotReadingRepository readingRepository,
                               UserRepository userRepository,
                               WalletService walletService) {
        this.readingRepository = readingRepository;
        this.userRepository = userRepository;
        this.walletService = walletService;
    }

    /** Okumayı kaydeder ve ücretini cüzdandan düşer (ikisi birlikte ya olur ya olmaz) */
    @Transactional
    public ReadingResponseDTO saveReading(Long userId, ReadingRequestDTO request) {
        Spread spread = SPREADS.get(request.getSpreadId());
        if (spread == null) {
            throw new BadRequestException("Unknown spread type: " + request.getSpreadId());
        }
        if (request.getCards().size() != spread.cardCount()) {
            throw new BadRequestException(spread.name() + " needs exactly " + spread.cardCount() + " cards.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        walletService.debit(userId, spread.cost(), "READING", spread.name());

        TarotReading reading = new TarotReading();
        reading.setUser(user);
        reading.setSpreadType(spread.name());
        reading.setQuestion(request.getQuestion());
        reading.setTopic(request.getTopic());
        reading.setCards(String.join("\n", request.getCards()));
        reading.setCoinsSpent(spread.cost());
        reading.setAiInterpretation(request.getInterpretation());

        return toDTO(readingRepository.save(reading));
    }

    @Transactional(readOnly = true)
    public List<ReadingResponseDTO> getReadingsForUser(Long userId) {
        return readingRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    /** Hesap silinirken kişisel fal kayıtları da silinir (KVKK) */
    @Transactional
    public void deleteReadingsForUser(Long userId) {
        readingRepository.deleteAll(readingRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    private ReadingResponseDTO toDTO(TarotReading r) {
        List<String> cards = r.getCards() == null ? List.of() : Arrays.asList(r.getCards().split("\n"));
        return new ReadingResponseDTO(
                r.getId(),
                r.getSpreadType(),
                r.getQuestion(),
                r.getTopic(),
                cards,
                r.getCoinsSpent(),
                r.getAiInterpretation(),
                r.getCreatedAt());
    }
}
