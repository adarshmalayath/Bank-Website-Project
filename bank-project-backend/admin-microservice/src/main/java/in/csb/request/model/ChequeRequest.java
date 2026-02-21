package in.csb.request.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "chequeRequestStatus")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class ChequeRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int chequeReqId;

    private String chequeHolderName;

    private String accountNumber;

    private String email;

    private String branchName;

    private String contact;

    private LocalDate appliedOn;

    private String requestStatus;
}