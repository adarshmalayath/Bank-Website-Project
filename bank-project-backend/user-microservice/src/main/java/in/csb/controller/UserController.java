package in.csb.controller;

import in.csb.domain.*;
import in.csb.dto.*;
import in.csb.util.*;
import in.csb.response.model.*;
import in.csb.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import java.security.InvalidKeyException;
import java.util.*;
import org.springframework.security.core.userdetails.User;
import java.security.Key;
import org.springframework.security.authentication.*;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import in.csb.exceptions.*;
import org.springframework.http.HttpHeaders;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import javax.validation.Valid;

@RestController
@RequestMapping("/api/users")
@Slf4j
public class UserController {

    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    private final ModelMapper modelMapper;

    public class ErrorResponse {
        private int status;
        private String message;

        public ErrorResponse(String message) {
            this.status = HttpStatus.NOT_FOUND.value();
            this.message = message;
        }

    }

    public UserController(UserService userService, ModelMapper modelMapper) {
        this.userService = userService;
        this.modelMapper = modelMapper;
    }

    private static final String ALGORITHM = "AES";
    private static final byte[] keyValue = "1234567891234567".getBytes();

    private static Key generateKey() {
        Key key = new SecretKeySpec(keyValue, ALGORITHM);
        return key;
    }

    public static String encrypt(String valueToEnc, Key key) throws Exception {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.ENCRYPT_MODE, key);
        byte[] encValue = cipher.doFinal(valueToEnc.getBytes());
        byte[] encryptedByteValue = Base64.getEncoder().encode(encValue);
        System.out.println("Encrypted Value :: " + new String(encryptedByteValue));
        return new String(encryptedByteValue);
    }

    public static String decrypt(String encryptedValue, Key key) throws Exception {
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.DECRYPT_MODE, key);
        byte[] encryptedBytes = Base64.getDecoder().decode(encryptedValue);
        byte[] decryptedBytes = cipher.doFinal(encryptedBytes);
        String decryptedValue = new String(decryptedBytes);
        return decryptedValue;
    }

    @PostMapping("/add-user")
    public ResponseEntity<AccountDto> createUserAccount(@Valid @RequestBody AccountDto accountDto) throws Exception {
        Optional<Account> userExists = userService.findByEmail(accountDto.getEmail());
        if (userExists.isPresent()) {
            throw new UserAlreadyExistsException("User already exists");
        }
        Key key = generateKey();
        String encryptedPassword = encrypt(accountDto.getPassword(), key);
        Account user = modelMapper.map(accountDto, Account.class);
        user.setPassword(encryptedPassword);
        user.setPwdKey(key.getEncoded());
        user.setUserName(accountDto.getEmail());
        Account savedUser = userService.save(user);
        AccountDto savedAccountDto = modelMapper.map(savedUser, AccountDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAccountDto);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginDto loginDto) throws Exception {
        log.info("Logging in user: {}", loginDto);
        Optional<Account> user = userService.findUserByUserName(loginDto.getUserName());
        if (user.isEmpty()) {
            log.error("Exception in login: {}", loginDto);
            throw new UserDoesNotExistException("User does not exist");
        }
        byte[] keyBytes = user.get().getPwdKey();
        if (keyBytes.length != 16 && keyBytes.length != 24 && keyBytes.length != 32) {
            throw new InvalidKeyException("Invalid key length for AES");
        }
        Key key = new SecretKeySpec(keyBytes, ALGORITHM);
        String decryptedPassword = decrypt(user.get().getPassword(), key);
        if (!decryptedPassword.equals(loginDto.getPassword())) {
            throw new InvalidPasswordException("Invalid password");
        }
        String token = jwtUtil.generateToken(loginDto.getUserName());
        AuthResponse authResponse = new AuthResponse(token);
        return ResponseEntity.status(HttpStatus.OK).body(authResponse);
    }

    @GetMapping("/authenticate")
    public ResponseEntity<AccountDto> authenticate(@RequestHeader(name = "Authorization") String authHeader) {
        try {
            String token = authHeader.substring("Bearer ".length());
            String username = jwtUtil.extractUsername(token);
            Optional<Account> user = userService.findUserByUserName(username);
            if (user.isPresent()) {
                AccountDto accountDto = modelMapper.map(user.get(), AccountDto.class);
                return ResponseEntity.status(HttpStatus.OK).body(accountDto);
            } else {
                log.error("Exception in authenticate: User not found");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }
        } catch (StringIndexOutOfBoundsException e) {
            log.error("Exception in authenticate: Invalid Authorization header format");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        } catch (ExpiredJwtException e) {
            log.error("Exception in authenticate: JWT token has expired");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        } catch (JwtException e) {
            log.error("Exception in authenticate: Invalid JWT token");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        } catch (Exception e) {
            log.error("Exception in authenticate: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }

    @GetMapping({ "/user-datas" })
    public ResponseEntity findAllUsers() {
        List<Account> user = userService.findAllUsers();
        if (user.isEmpty()) {
            throw new UserDoesNotExistException("No Users Found");
        }
        return ResponseEntity.ok(user);
    }

    @PutMapping("/user-update/{email}")
    public ResponseEntity<Account> updateUserAccount(@PathVariable("email") String email,
            @RequestBody Account account) {
        Optional<Account> userAccount = userService.findByEmail(email);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/users/user-update/{email}");
            throw new UserNotFoundException("User with email id " + email + " not found");
        }
        userAccount.get().setUserAddress(account.getUserAddress());
        userAccount.get().setUserContact(account.getUserContact());
        userAccount.get().setUserAltContact(account.getUserAltContact());
        userService.save(userAccount.get());
        return ResponseEntity.ok().body(userAccount.get());
    }

    @PutMapping("/reset-password/{email}")
    public ResponseEntity<Account> updatePassword(@PathVariable("email") String email, @RequestBody Account account) throws Exception {
        Optional<Account> userAccount = userService.findByEmail(email);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/users/reset-password//{email}");
            throw new UserNotFoundException("User with email id " + email + " not found");
        }
        Key key = generateKey();
        String encryptedPassword = encrypt(account.getPassword(), key);
        userAccount.get().setPassword(encryptedPassword);
        userService.save(userAccount.get());
        return ResponseEntity.ok().body(userAccount.get());
    }

    @GetMapping({ "/user-data/{userAccountNumber}" })
    public ResponseEntity getUserByUserAccountNumber(@PathVariable String userAccountNumber) {
        Optional<Account> user = userService.findByUserAccountNumber(userAccountNumber);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user);
    }

    @GetMapping({ "/users-report/{userBranchName}" })
    public ResponseEntity getUserByUserBranchName(@PathVariable String userBranchName) {
        List<Account> user = userService.findUserByUserBranchName(userBranchName);
        if (user.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user);
    }

    @PutMapping("/user-data/{userAccountNumber}")
    public ResponseEntity<Account> updateAccountBalance(@PathVariable String userAccountNumber,
            @RequestBody Account account) {
        Optional<Account> userAccount = userService.findByUserAccountNumber(userAccountNumber);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/users/user-data/{userAccountNumber}");
            throw new UserNotFoundException("User with  " + userAccountNumber + " not found");
        }
        userAccount.get().setBalance(account.getBalance());
        userService.save(userAccount.get());
        return ResponseEntity.ok().body(userAccount.get());
    }

    @DeleteMapping("/removeUser/{userId}")
    public ResponseEntity removeUser(@PathVariable int userId) {
        Optional<Account> userAccount = userService.deleteById(userId);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/users/removeUser/{userId}");
            throw new UserNotFoundException("User with  " + userId + " not found");
        }
        return ResponseEntity.ok().body("User with ID " + userId + " has been successfully deleted");
    }

    @PostMapping({ "/add-card-details" })
    public ResponseEntity<CardDto> addCardDetails(@Valid @RequestBody CardDto cardDto) {
        Card card = modelMapper.map(cardDto, Card.class);
        Card savedCard = userService.save(card);
        cardDto = modelMapper.map(savedCard, CardDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).body(cardDto);
    }

    @GetMapping({ "/view-card-details/{userAccountNumber}" })
    public ResponseEntity<?> getAlLCardDetails(@PathVariable("userAccountNumber") String accountNumber) {
        List<Card> card = userService.findCardByAccountNumber(accountNumber);
        if (card.isEmpty()) {
            throw new UserNotFoundException("No Card Details");
        }
        return ResponseEntity.ok(card);
    }

    @PutMapping({ "/add-kyc/{userAccountNumber}" })
    public ResponseEntity<Account> addCustomerKycDetails(
            @PathVariable("userAccountNumber") String userAccountNumber,
            @RequestParam("aadharImg") MultipartFile aadharImg,
            @RequestParam("panImg") MultipartFile panImg) throws IOException {
        Optional<Account> userAccount = userService.findByUserAccountNumber(userAccountNumber);
        if (userAccount.isEmpty()) {
            log.debug("PUT /api/users/add-kyc/{userAccountNumber}");
            throw new UserNotFoundException("User with " + userAccountNumber + " not found");
        }
        userAccount.get().setUserAadharImg(aadharImg.getBytes());
        userAccount.get().setUserPANImg(panImg.getBytes());
        userService.save(userAccount.get());
        return ResponseEntity.ok().body(userAccount.get());
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<?> handleUserNotFoundException(UserNotFoundException ex) {
        Map<String, String> error = Map.of("error", ex.getMessage(), "status", HttpStatus.NOT_FOUND.toString(), "path",
                "/api/v1/users/user-update");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    @ExceptionHandler(FieldNotFoundException.class)
    public ResponseEntity<?> handleFieldNotFoundException(FieldNotFoundException ex) {
        Map<String, String> error = Map.of("error", ex.getMessage(), "status",
                HttpStatus.INTERNAL_SERVER_ERROR.toString(), "path", "/api/v1/users/add-user");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }

}