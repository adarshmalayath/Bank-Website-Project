package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.request.model.GoldLoanRequest;

import java.util.Optional;

public interface GoldLoanRequestRepository extends JpaRepository<GoldLoanRequest, Integer>{

    Optional<GoldLoanRequest> findByLoanId(int loanId);
    
}
