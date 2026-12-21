
package com.lunarcana.lunarcana.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "reading_cards")
public class ReadingCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reading_id", nullable = false)
    private TarotReading reading;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tarot_card_id", nullable = false)
    private TarotCard tarotCard;

    @Column(name = "card_position", nullable = false, length = 50)
    private String cardPosition;

    @Column(name = "is_reversed", nullable = false)
    private boolean reversed = false;

    public ReadingCard() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public TarotReading getReading() {
        return reading;
    }

    public void setReading(TarotReading reading) {
        this.reading = reading;
    }

    public TarotCard getTarotCard() {
        return tarotCard;
    }

    public void setTarotCard(TarotCard tarotCard) {
        this.tarotCard = tarotCard;
    }

    public String getCardPosition() {
        return cardPosition;
    }

    public void setCardPosition(String cardPosition) {
        this.cardPosition = cardPosition;
    }

    public boolean isReversed() {
        return reversed;
    }

    public void setReversed(boolean reversed) {
        this.reversed = reversed;
    }
}
