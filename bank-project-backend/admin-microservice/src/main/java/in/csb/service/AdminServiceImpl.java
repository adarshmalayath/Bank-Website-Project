package in.csb.service;

import in.csb.controller.AdminController;
import in.csb.dto.*;
import in.csb.domain.*;
import in.csb.repository.*;
import in.csb.request.model.*;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class AdminServiceImpl implements AdminService {
    
    @Autowired
    private AdminRepository adminRepository;
    @Autowired
    private CardRepository cardRepository;
    @Autowired
    private ChequeRequestRepository chequeRequestRepository;
    @Autowired
    private ChequeStatusRepository chequeStatusRepository;
    @Autowired
    private RegRequestRepository regRequestRepository;
    @Autowired
    private GoldLoanRequestRepository goldLoanRequestRepository;
    @Autowired
    private GoldLoanStatusRepository goldLoanStatusRepository;
    
    private Logger log = LoggerFactory.getLogger(AdminController.class);

    @Autowired
    private RestTemplate restTemplate;

    private String url = "http://localhost:8080/api/users/user-data/{userAccountNumber}";

    private ResponseEntity<Account> accountRE;
    private final CardRequestRepository cardRequestRepository;


    public AdminServiceImpl(AdminRepository adminRepository,
                            CardRequestRepository cardRequestRepository) {
        log.debug("AddAdminServiceImpl(AddAdminRepository addAdminRepository) called");
        this.adminRepository = adminRepository;
        this.cardRequestRepository = cardRequestRepository;
        // this.chequeRequestRepository = chequeRequestRepository;
    }

    @Override
    public Admin save(Admin admin) {
        return adminRepository.save(admin);
    }

    @Override
    public Card save(Card card) {
        return cardRepository.save(card);
    }

    @Override
    public Optional<Admin> findByEmail(String email) {
        return adminRepository.findByEmail(email);
    }

    @Override
    public Optional<Admin> findUserByEmailAndPassword(String email, String password) {
        return adminRepository.findUserByEmailAndPassword(email, password);
    }

    @Override
    public List<Admin> getAllUsers() {
        return adminRepository.findAll();
    }

    @Override
    public Optional<Admin> findById(int id) {
        return adminRepository.findById(id);
    }

    @Override
    public List<Card> findAllCardRequest() {
        return cardRepository.findAll();
    }

    @Override
    public Optional<Card> findByRequestId(int requestId) {
        return cardRepository.findByRequestId(requestId);
    }

    @Override
    public CardRequest save(CardRequest cardRequest) {
        return  cardRequestRepository.save(cardRequest);
    }

    @Override
    public List<CardRequest> findAllCardApplications() {
        return cardRequestRepository.findAll();
    }

    @Override
    public void delete(Card card) {
        Optional<Card> existingCard = cardRepository.findById(card.getRequestId());
        if (existingCard.isPresent()) {
            cardRepository.delete(existingCard.get());
        }
    }

    @Override
    public String login(String email, String userPassword) {
        Admin user = adminRepository.findUserByEmailAndPassword(email, userPassword).orElseThrow(
                //() -> throw new InvalidLoginException("Account login information is incorrect.")
        );
        if (user != null && user.getPassword().equals(userPassword)) {
            return "success";
        } else {
            return "failed";
        }
    }

    @Override
    public ChequeRequest save(ChequeRequest chequeRequest) {
        return chequeRequestRepository.save(chequeRequest);
    }

    @Override
    public GoldLoanRequest save(GoldLoanRequest goldLoanRequest) {
        return goldLoanRequestRepository.save(goldLoanRequest);
    }

    @Override
    public GoldLoanStatus save(GoldLoanStatus goldLoanStatus) {
        return goldLoanStatusRepository.save(goldLoanStatus);
    }

    @Override
    public List<ChequeRequest> findAllChequeRequests() {
        return chequeRequestRepository.findAll();
    }

    @Override
    public List<ChequeStatus> findAllChequeApplications() {
        return chequeStatusRepository.findAll();
    }

    @Override
    public List<GoldLoanStatus> findAllLoanApplications() {
        return goldLoanStatusRepository.findAll();
    }

    @Override
    public List<GoldLoanRequest> findAllGoldLoanRequests() {
        return goldLoanRequestRepository.findAll();
    }

    @Override
    public Optional<ChequeRequest> findByChequeReqId(int chequeReqId) {
        return chequeRequestRepository.findByChequeReqId(chequeReqId);
    }

    @Override
    public Optional<GoldLoanRequest> findByLoanId(int loanId) {
        return goldLoanRequestRepository.findByLoanId(loanId);
    }

    @Override
    public void delete(ChequeRequest chequeRequest) {
        Optional<ChequeRequest> existingCheque = chequeRequestRepository.findById(chequeRequest.getChequeReqId());
        if (existingCheque.isPresent()) {
            chequeRequestRepository.delete(existingCheque.get());
        }
    }

    @Override
    public void delete(GoldLoanRequest goldLoanRequest) {
        Optional<GoldLoanRequest> existingLoan = goldLoanRequestRepository.findById(goldLoanRequest.getLoanId());
        if (existingLoan.isPresent()) {
            goldLoanRequestRepository.delete(existingLoan.get());
        }
    }

    @Override
    public ChequeStatus save(ChequeStatus chequeStatus) {
        return  chequeStatusRepository.save(chequeStatus);
    }

    @Override
    public UserRegRequest save(UserRegRequest account) {
        return regRequestRepository.save(account);
    }
    
    @Override
    public List<GoldLoanStatus> findLoanRequestByUserAccountNumber(String userAccountNumber) {
        return goldLoanStatusRepository.findLoanRequestByUserAccountNumber(userAccountNumber);
    }

    @Override
    public Optional<Admin> findAdminByEmailAndPassword(String email, String password) {
        return adminRepository.findAdminByEmailAndPassword(email, password);
    }

    // @Override
    // public Account getUserByUserAccountNumber(@PathVariable("userAccountNumber") String userAccountNumber) {
    //     accountRE = restTemplate.getForEntity(url, Account.class, userAccountNumber);
    //     if (accountRE.getStatusCode().is2xxSuccessful()) {
    //         Account user = accountRE.getBody();
    //         return user;
    //     }
    //     return null;
    // }

    @Override
    public Optional<Admin> findAdminByUserName(String username) {
        return adminRepository.findAdminByUserName(username);
    }
}
