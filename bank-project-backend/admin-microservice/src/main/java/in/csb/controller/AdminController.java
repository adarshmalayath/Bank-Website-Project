package in.csb.controller;

import in.csb.domain.*;
import in.csb.dto.*;
import in.csb.exceptions.*;
import in.csb.request.model.*;
import in.csb.service.AdminService;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.io.IOException;

@RestController
@RequestMapping("/api/admin")
@Slf4j
public class AdminController {

    private AdminService adminService;

    private final ModelMapper modelMapper;

    public AdminController(AdminService adminService, ModelMapper modelMapper) {
        this.adminService = adminService;
        this.modelMapper = modelMapper;
    }

    @GetMapping({"/view-customer-card-request"})
    public ResponseEntity findAllCardRequest() {
        List<Card> card = adminService.findAllCardRequest();
        if (card.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(card);
    }

    @GetMapping({"/view-customer-cheque-request"})
    public ResponseEntity findAllChequeRequests() {
        List<ChequeRequest> chequeRequest = adminService.findAllChequeRequests();
        if (chequeRequest.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(chequeRequest);
    }

    @GetMapping({"/view-gold-loan-request"})
    public ResponseEntity findAllGoldLoanRequests() {
        List<GoldLoanRequest> goldLoanRequest = adminService.findAllGoldLoanRequests();
        if (goldLoanRequest.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(goldLoanRequest);
    }

    @GetMapping({"/view-card-applications"})
    public ResponseEntity findAllCardApplications() {
        List<CardRequest> card = adminService.findAllCardApplications();
        if (card.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(card);
    }

    @GetMapping({"/view-cheque-applications"})
    public ResponseEntity findAllChequeApplications() {
        List<ChequeStatus> chequeStatus = adminService.findAllChequeApplications();
        if (chequeStatus.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(chequeStatus);
    }

    @GetMapping({"/view-loan-applications/{userAccountNumber}"})
    public ResponseEntity<?> findLoanByUserAccountNumber(@PathVariable("userAccountNumber") String userAccountNumber) {
        List<GoldLoanStatus> goldLoans = adminService.findLoanRequestByUserAccountNumber(userAccountNumber);
        if(goldLoans.isEmpty()){
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(goldLoans);
    }

    @GetMapping({"/view-loan-applications"})
    public ResponseEntity findAllLoanApplications() {
        List<GoldLoanStatus> loanStatus = adminService.findAllLoanApplications();
        if (loanStatus.isEmpty()) {
            throw new InvalidRequestException("Invalid Request");
        }
        return ResponseEntity.ok(loanStatus);
    }

    @PutMapping({"/view-customer-card-request/requestStatus/{requestId}"})
    public ResponseEntity<Card> updateCardStatus(@PathVariable("requestId") int requestId, @RequestBody Card card) {
        Optional<Card> cardReq = adminService.findByRequestId(requestId);
        if (cardReq.isEmpty()) {
            log.debug("PUT /view-customer-card-request/requestStatus/{requestId}");
            throw new InvalidRequestException("Request with request id " + requestId + " not found");
        }
        cardReq.get().setRequestStatus(card.getRequestStatus());
        adminService.save(cardReq.get());

        CardRequest cardRequest = new CardRequest();
        cardRequest.setRequestId(cardReq.get().getRequestId());
        cardRequest.setCardHolderName(cardReq.get().getCardHolderName());
        cardRequest.setAccountNumber(cardReq.get().getAccountNumber());
        cardRequest.setEmail(cardReq.get().getEmail());
        cardRequest.setCardType(cardReq.get().getCardType());
        cardRequest.setBranchName(cardReq.get().getBranchName());
        cardRequest.setContact(cardReq.get().getContact());
        cardRequest.setAppliedAt(cardReq.get().getAppliedAt());
        cardRequest.setRequestStatus(cardReq.get().getRequestStatus());
        adminService.save(cardRequest);

        adminService.delete(cardReq.get());
        return ResponseEntity.ok().body(cardReq.get());
    }

    @PutMapping({"/view-cheque-request/requestStatus/{chequeReqId}"})
    public ResponseEntity<ChequeRequest> updateChequeStatus(@PathVariable("chequeReqId") int chequeReqId, @RequestBody ChequeRequest chequeRequest) {
        Optional<ChequeRequest> chequeReq = adminService.findByChequeReqId(chequeReqId);
        if (chequeReq.isEmpty()) {
            log.debug("PUT /view-customer-cheque-request/requestStatus/{chequeReqId}");
            throw new InvalidRequestException("Request with request id " + chequeReqId + " not found");
        }
        chequeReq.get().setRequestStatus(chequeRequest.getRequestStatus());
        adminService.save(chequeReq.get());

        ChequeStatus cheqStatus = new ChequeStatus();
        cheqStatus.setChequeReqId(chequeReq.get().getChequeReqId());
        cheqStatus.setChequeHolderName(chequeReq.get().getChequeHolderName());
        cheqStatus.setAccountNumber(chequeReq.get().getAccountNumber());
        cheqStatus.setEmail(chequeReq.get().getEmail());
        cheqStatus.setBranchName(chequeReq.get().getBranchName());
        cheqStatus.setContact(chequeReq.get().getContact());
        cheqStatus.setAppliedOn(chequeReq.get().getAppliedOn());
        cheqStatus.setRequestStatus(chequeReq.get().getRequestStatus());
        adminService.save(cheqStatus);

        adminService.delete(chequeReq.get());
        return ResponseEntity.ok().body(chequeReq.get());
    }

    @PutMapping({"/view-gold-loan-request/requestStatus/{loanId}"})
    public ResponseEntity<GoldLoanRequest> updateGoldLoanStatus(@PathVariable("loanId") int loanId, @RequestBody GoldLoanRequest goldLoanRequest) {
        Optional<GoldLoanRequest> loanReq = adminService.findByLoanId(loanId);
        if (loanReq.isEmpty()) {
            log.debug("PUT /view-gold-loan-request/requestStatus/{loanId}");
            throw new InvalidRequestException("Request with request id " + loanId + " not found");
        }
        loanReq.get().setRequestStatus(goldLoanRequest.getRequestStatus());
        adminService.save(loanReq.get());

        GoldLoanStatus loanStatus = new GoldLoanStatus();
        loanStatus.setLoanId(loanReq.get().getLoanId());
        loanStatus.setCustomerName(loanReq.get().getCustomerName());
        loanStatus.setUserAccountNumber(loanReq.get().getUserAccountNumber());
        loanStatus.setUserAddress(loanReq.get().getUserAddress());
        loanStatus.setNoOfJewels(loanReq.get().getNoOfJewels());
        loanStatus.setJewelWeight(loanReq.get().getJewelWeight());
        loanStatus.setDisburseAmount(loanReq.get().getDisburseAmount());
        loanStatus.setCreatedOn(loanReq.get().getCreatedOn());
        loanStatus.setRequestStatus(loanReq.get().getRequestStatus());
        adminService.save(loanStatus);

        adminService.delete(loanReq.get());
        return ResponseEntity.ok().body(loanReq.get());
    }

    @PutMapping("/reset-password/{email}")
    public ResponseEntity<Admin> updatePassword(@PathVariable("email") String email, @RequestBody Admin admin) {
        Optional<Admin> userAccount = adminService.findByEmail(email);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/admin/reset-password//{email}");
            throw new UserNotFoundException("Admin with email id " + email + " not found");
        }
        userAccount.get().setPassword(admin.getPassword());
        adminService.save(userAccount.get());
        return ResponseEntity.ok().body(userAccount.get());
    }

    @PostMapping({"/customer-card-request"})
    public ResponseEntity cardRequest(@Valid @RequestBody CardDto cardDto) {
        Card card = modelMapper.map(cardDto, Card.class);
        Card savedCard = adminService.save(card);
        cardDto = modelMapper.map(savedCard, CardDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).body(cardDto);
    }

    @PostMapping({"/customer-cheque-request"})
    public ResponseEntity chequeRequest(@Valid @RequestBody ChequeRequestDto chequeRequestDto) {
        ChequeRequest chequeRequest = modelMapper.map(chequeRequestDto, ChequeRequest.class);
        ChequeRequest savedChequeRequest = adminService.save(chequeRequest);
        chequeRequestDto = modelMapper.map(savedChequeRequest, ChequeRequestDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).body(chequeRequestDto);
    }

    @PostMapping({"/gold-loan-request"})
    public ResponseEntity goldLoanRequest(@Valid @RequestBody GoldLoanRequestDto goldLoanRequestDto) {
        GoldLoanRequest goldLoanReq = modelMapper.map(goldLoanRequestDto, GoldLoanRequest.class);
        GoldLoanRequest savedGoldLoanReq = adminService.save(goldLoanReq);
        goldLoanRequestDto = modelMapper.map(savedGoldLoanReq, GoldLoanRequestDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).body(goldLoanRequestDto);
    }

    // @PostMapping({"/add-user-request"})
    // public ResponseEntity createRegisterRequest(@Valid @RequestBody UserRegRequest userRegRequest) {
    //     // Optional<UserRegRequest> userExists = adminService.findByUserEmail(userRegRequest.getEmail());
    //     // if (userExists.isPresent()) {
    //     //     log.error("Exception in register: {}", userRegRequest);
    //     //     throw new UserAlreadyExistsException("User already exists");
    //     // }
    //     if(adminService.getUserByUserAccountNumber(userRegRequest.getUserAccountNumber()) != null){
    //         throw new UserAlreadyExistsException("User already exists");
    //     }
    //     log.info("Registering user: {}", userRegRequest);
    //     UserRegRequest userRequest = modelMapper.map(userRegRequest, UserRegRequest.class);
    //     UserRegRequest savedUser = adminService.save(userRequest);
    //     userRegRequest = modelMapper.map(savedUser, UserRegRequest.class);
    //     return ResponseEntity.status(HttpStatus.CREATED).body(userRegRequest);
    // }

    @PostMapping({"/login"})
    public ResponseEntity<AdminDto> login(@Valid @RequestBody LoginDto loginDto) {
        log.info("Logging in admin: {}", loginDto);
        Optional<Admin> user = adminService.findUserByEmailAndPassword(loginDto.getEmail(), loginDto.getPassword());
        if (user.isEmpty()) {
            log.error("Exception in login: {}", loginDto);
            throw new UserDoesNotExistException("User does not exist");
        }
        AdminDto adminDto = null;
        if(loginDto.getEmail() == "adarshmalayath@gmail.com" && loginDto.getPassword() == "adarsh123@")
        {
            adminDto = modelMapper.map(user.get(), AdminDto.class);
        }
        return ResponseEntity.status(HttpStatus.OK).body(adminDto);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<?> handleUserNotFoundException(UserNotFoundException ex) {
        Map<String, String> error = Map.of("error", ex.getMessage(), "status", HttpStatus.NOT_FOUND.toString(), "path", "/api/v1/users/user-update");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    @ExceptionHandler(FieldNotFoundException.class)
    public ResponseEntity<?> handleFieldNotFoundException(FieldNotFoundException ex) {
        Map<String, String> error = Map.of("error", ex.getMessage(), "status", HttpStatus.INTERNAL_SERVER_ERROR.toString(), "path", "/api/v1/users/add-user");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }

}
