package in.csb.repository;

import in.csb.domain.Card;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CardRepository extends JpaRepository<Card, Integer> {
    List<Card> findCardByAccountNumber(String userAccountNumber);
}