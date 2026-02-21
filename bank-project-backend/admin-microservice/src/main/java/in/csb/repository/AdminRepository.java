package in.csb.repository;

import in.csb.domain.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AdminRepository extends JpaRepository<Admin, Integer>{
    
    Optional<Admin> findByEmail(String email);

    Optional<Admin> findUserByEmailAndPassword(String email, String password);

    Optional<Admin> findAdminByEmailAndPassword(String email, String password);

    Optional<Admin> findAdminByUserName(String username);

}
