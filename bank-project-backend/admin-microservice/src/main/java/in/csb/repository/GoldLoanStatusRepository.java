package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.domain.*;

import java.util.List;

public interface GoldLoanStatusRepository extends JpaRepository<GoldLoanStatus, Integer> {

    List<GoldLoanStatus> findLoanRequestByUserAccountNumber(String userAccountNumber);
    
}
