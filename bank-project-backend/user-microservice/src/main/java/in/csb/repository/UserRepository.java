package in.csb.repository;

import in.csb.domain.Account;
import java.util.*;
import org.springframework.security.core.userdetails.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<Account, Integer>{
    
    Optional<Account> findByEmail(String email);

    Optional<Account> findUserByEmailAndPassword(String email, String password);
    
    Optional<Account> findByUserAccountNumber(String userAccountNumber);

    List<Account> findUserByUserBranchName(String userBranchName);

    User findByUserName(String username);

    Optional<Account> findUserByUserNameAndPassword(String userName, String password);

    Optional<Account> findUserByUserName(String username);
}
