package in.csb.service;

import in.csb.domain.*;

import java.util.List;

import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;


public interface UserService {

    Account save(Account account);

    Card save(Card card);

    Optional<Account> findByEmail(String email);

    Optional<Account> findUserByEmailAndPassword(String email, String password);
    
    Optional<Account> findByUserAccountNumber(String userAccountNumber);

    List<Account> findUserByUserBranchName(String userBranchName);

    List<Account> findAllUsers();

    String login(String email, String userPassword);

    List<Account> getAllUsers();

    Optional<Account> findById(int id);

    Optional<Account> deleteById(int userId);

    List<Card> findCardByAccountNumber(String accountNumber);

    UserDetails loadUserByUsername(String userName);

    Optional<Account> findUserByUserNameAndPassword(String userName, String password);

    Optional<Account> findUserByUserName(String username);
}
