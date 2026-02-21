package in.csb.repository;

import in.csb.domain.Transaction;

import java.util.List;
import java.time.LocalDate;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.*;

import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Integer> {

    @Modifying
    @Query("update Transaction t set t.currBalance = t.currBalance + :amount where t.userAccountNumber = :userAccountNumber and t.beneAccountNumber = :beneAccountNumber")
    
    Transaction debitAccount(@Param("userAccountNumber") String userAccountNumber,
            @Param("beneAccountNumber") String beneficiaryId, @Param("amount") int amount);
            @Query("SELECT t FROM Transaction t WHERE t.transDate BETWEEN :startDate AND :endDate AND t.userAccountNumber = :userAccountNumber")
            List<Transaction> findTransactionsByTransDateBetween(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate, @Param("userAccountNumber") String userAccountNumber);

    List<Transaction> findTransactionsByUserAccountNumber(String userAccountNumber);

    @Query("SELECT t FROM Transaction t WHERE t.transDate BETWEEN :startDate AND :endDate")
    List<Transaction> findTransactionsByTransDate(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

}
