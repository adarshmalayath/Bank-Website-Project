package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.request.model.ChequeRequest;
import java.util.Optional;

public interface ChequeRequestRepository extends JpaRepository<ChequeRequest, Integer> {
    
    Optional<ChequeRequest> findByChequeReqId(int chequeReqId);
}
