package in.csb.service;

import in.csb.exceptions.*;
import in.csb.domain.*;
import in.csb.controller.UserController;
import in.csb.repository.*;
import lombok.extern.slf4j.Slf4j;
import java.util.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.User;

@Slf4j
@Service
public class UserServiceImpl implements UserService,UserDetailsService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CardRepository cardRepository;

    private Logger log = LoggerFactory.getLogger(UserController.class);

    public UserServiceImpl(UserRepository userRepository) {
        log.debug("AddUserServiceImpl(AddUserRepository addUserRepository) called");
        this.userRepository = userRepository;
    }

    @Override
    public Account save(Account account) {
        return userRepository.save(account);
    }

    @Override
    public Optional<Account> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public List<Account> findAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Optional<Account> findUserByEmailAndPassword(String email, String password) {
        return userRepository.findUserByEmailAndPassword(email, password);
    }

    @Override
    public Optional<Account> findByUserAccountNumber(String userAccountNumber) {
        return userRepository.findByUserAccountNumber(userAccountNumber);
    }

    @Override
    public List<Account> findUserByUserBranchName(String userBranchName) {
        return userRepository.findUserByUserBranchName(userBranchName);
    }

    @Override
    public List<Account> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Optional<Account> findById(int id) {
        return userRepository.findById(id);
    }

    public Optional<Account> deleteById(int userId) {
        Optional<Account> account = userRepository.findById(userId);
        if (account.isPresent()) {
            userRepository.deleteById(userId);
        }
        return account;
    }

    @Override
    public String login(String email, String userPassword) {
        Account user = userRepository.findUserByEmailAndPassword(email, userPassword).orElseThrow(
        // () -> throw new InvalidLoginException("Account login information is
        // incorrect.")
        );
        if (user != null && user.getPassword().equals(userPassword)) {
            return "success";
        } else {
            return "failed";
        }
    }

    @Override
    public Card save(Card card) {
        return cardRepository.save(card);
    }

    @Override
    public List<Card> findCardByAccountNumber(String accountNumber) {
        return cardRepository.findCardByAccountNumber(accountNumber);
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UserDoesNotExistException {
        User user = userRepository.findByUserName(username);
        return new org.springframework.security.core.userdetails.User(user.getUsername(), user.getPassword(),
                Collections.EMPTY_LIST);
    }

    @Override
    public Optional<Account> findUserByUserNameAndPassword(String userName, String password) {
        return userRepository.findUserByUserNameAndPassword(userName,password);
    }

    @Override
    public Optional<Account> findUserByUserName(String username) {
        return userRepository.findUserByUserName(username);
    }

}
