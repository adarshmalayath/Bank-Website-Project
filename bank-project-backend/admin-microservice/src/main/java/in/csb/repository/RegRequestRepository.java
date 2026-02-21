package in.csb.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import in.csb.request.model.*;
import java.util.Optional;

public interface RegRequestRepository extends JpaRepository<UserRegRequest, Integer> {
    
}
