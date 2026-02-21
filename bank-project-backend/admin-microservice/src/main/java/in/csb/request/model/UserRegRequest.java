package in.csb.request.model;

import in.csb.enums.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDate;


@Entity
@Table(name="register_requests")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class UserRegRequest {

    @Id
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

    private String userName;

    private String requestStatus;

}
