package in.csb.service;
import in.csb.domain.*;

import java.util.Optional;
import java.util.List;

import java.time.LocalDate;

public interface TransactionService {

    Transaction save(Transaction transaction);

    OfflineData save(OfflineData offlineData);

    Beneficiary addBeneficiary(Beneficiary beneficiary);

    Optional<Beneficiary> findByBeneAccountNumber(String beneAccountNumber);

    List<Beneficiary> findBeneficiariesByUserAccountNumber(String userAccountNumber);

    List<Transaction> findAllTransactions();

    List<OfflineData> findAllOffTransactions();

    Transaction debitAccount(String userAccountNumber,String beneficiaryId, int amount);

    Transaction creditAccount(String userAccountNumber, int Amount);

    Account getUserByUserAccountNumber(String userAccountNumber);

    void updateAccountBalance(String userAccountNumber, int newUserBalance);

    List<Transaction> findTransactionsByTransDateBetween(LocalDate fromDate, LocalDate toDate, String userAccountNumber);

    List<Transaction> findTransactionsByUserAccountNumber(String userAccountNumber);

    List<Transaction> findTransactionsByTransDate(LocalDate startDate, LocalDate endDate);

    List<OfflineData> getAllOfflineData();
}