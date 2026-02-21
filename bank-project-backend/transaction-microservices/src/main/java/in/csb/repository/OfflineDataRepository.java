package in.csb.repository;

import in.csb.domain.OfflineData;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OfflineDataRepository extends JpaRepository<OfflineData, Integer> {
    
}