package in.csb.service;

import in.csb.domain.*;
import in.csb.request.model.*;
import in.csb.dto.*;

import java.util.List;
import java.util.Optional;


public interface AdminService {

    Admin save(Admin admin);

    Card save(Card card);

    ChequeRequest save(ChequeRequest chequeRequest);

    GoldLoanRequest save(GoldLoanRequest goldLoanRequest);

    GoldLoanStatus save(GoldLoanStatus goldLoanStatus);

    ChequeStatus save(ChequeStatus chequeStatus);

    Optional<Admin> findByEmail(String email);

    Optional<Admin> findUserByEmailAndPassword(String email, String password);

    String login(String email, String userPassword);

    List<Admin> getAllUsers();

    Optional<Admin> findById(int id);

    List<Card> findAllCardRequest();

    List<ChequeRequest> findAllChequeRequests();

    List<GoldLoanRequest> findAllGoldLoanRequests();

    Optional<Card> findByRequestId(int requestId);

    Optional<ChequeRequest> findByChequeReqId(int chequeReqId);

    Optional<GoldLoanRequest> findByLoanId(int loanId);

    CardRequest save(CardRequest cardRequest);

    List<CardRequest> findAllCardApplications();

    List<ChequeStatus> findAllChequeApplications();

    List<GoldLoanStatus> findAllLoanApplications();

    void delete(Card card);

    void delete(ChequeRequest chequeRequest);

    void delete(GoldLoanRequest goldLoanRequest);

    UserRegRequest save(UserRegRequest userRequest);

    List<GoldLoanStatus> findLoanRequestByUserAccountNumber(String userAccountNumber);

    Optional<Admin> findAdminByEmailAndPassword(String email, String password);

    Optional<Admin> findAdminByUserName(String username);
}
