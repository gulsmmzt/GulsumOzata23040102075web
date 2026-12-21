
package com.lunarcana.lunarcana.repository;

import com.lunarcana.lunarcana.entity.TarotReading;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TarotReadingRepository extends JpaRepository<TarotReading, Long> {

    List<TarotReading> findByUserIdOrderByCreatedAtDesc(Long userId);

}
