package in.csb.domain;

import lombok.*;

import java.time.LocalDate;

import in.csb.enums.*;

import javax.persistence.*;


@Entity
@Table(name = "customers")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    private String userFirstName;

    private String userLastName;

    private LocalDate userDOB;

    private String userNationality;

    @Enumerated(EnumType.STRING)
    private Gender userGender;

    private String password;

    private String userAddress;

    private String email;

    private String userContact;

    private String userAltContact;

    private int balance;

    private String userAadharNo;

    private String userPAN;

    @Enumerated(EnumType.STRING)
    private AccountType userAccType;

    private String userAccountNumber;

    private LocalDate createdDate;

    private String userBranchName;

    private String userIFSC;

    private byte[] pwdKey;

    private byte[] userAadharImg;

    private byte[] userPANImg;

    private String userName;

    private String requestStatus;

}
