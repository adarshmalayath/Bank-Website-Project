package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.domain.*;
import java.util.Optional;

public interface ChequeStatusRepository extends JpaRepository<ChequeStatus, Integer> {
    
}
