package in.csb.repository;

import in.csb.domain.Beneficiary;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface BeneficiaryRepository extends JpaRepository<Beneficiary , Integer> {

    Optional<Beneficiary> findByBeneAccountNumber(String beneAccountNumber);

    List<Beneficiary> findBeneficiariesByUserAccountNumber(String userAccountNumber);

    Beneficiary findByBeneAccountNumberAndUserAccountNumber(String beneAccountNumber, String userAccountNumber);
}