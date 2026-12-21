
package com.lunarcana.lunarcana.repository;

import com.lunarcana.lunarcana.entity.TarotCard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TarotCardRepository extends JpaRepository<TarotCard, Long> {
}
