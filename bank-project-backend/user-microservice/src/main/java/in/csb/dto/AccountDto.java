package in.csb.dto;

import lombok.*;

import java.time.LocalDate;

import in.csb.enums.*;

import javax.persistence.*;
import javax.validation.constraints.*;


@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class AccountDto {

    private int userId;
    @NotBlank
    @NotNull
    private String userFirstName;
    @NotBlank
    @NotNull
    private String userLastName;
  
    private LocalDate userDOB;
    @NotBlank
    @NotNull
    private String userNationality;

    @Enumerated(EnumType.STRING)
    private Gender userGender;

    @NotBlank
    @NotNull
    private String password;

    @NotBlank
    @NotNull
    private String userAddress;

    @NotBlank
    @NotNull
    @Email
    @Column(unique = true)
    private String email;

    @NotBlank
    @NotNull
    @Size(min=10, max=10)
    private String userContact;

    @NotBlank
    @NotNull
    @Size(min=10, max=10)
    private String userAltContact;

    @NotNull
    private int balance;

    @NotBlank
    @NotNull
    @Column(unique = true)
    @Size(min=12, max=12)
    private String userAadharNo;

    @NotBlank
    @NotNull
    @Column(unique = true)
    @Size(min=10, max=10)
    private String userPAN;

    @Enumerated(EnumType.STRING)
    private AccountType userAccType;

    @NotBlank
    @NotNull
    private String userBranchName;

    @Column(unique = true)
    private String userAccountNumber;

    private LocalDate createdDate;

    private String userIFSC;

    private byte[] pwdKey;

    private String userName;

    private String requestStatus;
}
