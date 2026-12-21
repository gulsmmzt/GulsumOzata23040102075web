
package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.entity.TarotCard;
import com.lunarcana.lunarcana.repository.TarotCardRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TarotCardService {

    private final TarotCardRepository tarotCardRepository;

    public TarotCardService(TarotCardRepository tarotCardRepository) {
        this.tarotCardRepository = tarotCardRepository;
    }

    public List<TarotCard> getAllCards() {
        return tarotCardRepository.findAll();
    }

    public Optional<TarotCard> getCardById(Long id) {
        return tarotCardRepository.findById(id);
    }

    public TarotCard saveCard(TarotCard tarotCard) {
        return tarotCardRepository.save(tarotCard);
    }

    public void deleteCard(Long id) {
        tarotCardRepository.deleteById(id);
    }
}
