
package com.lunarcana.lunarcana.repository;

import com.lunarcana.lunarcana.entity.ReadingCard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReadingCardRepository extends JpaRepository<ReadingCard, Long> {

    List<ReadingCard> findByReadingId(Long readingId);

}
