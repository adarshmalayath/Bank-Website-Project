package in.csb.request.model;

import javax.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "gold_loan_reaquests")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class GoldLoanRequest {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int loanId;

    private String userAccountNumber;

    private String customerName;

    private String userAddress;

    private int noOfJewels;

    private int jewelWeight;

    private int disburseAmount;

    private LocalDate createdOn;

    private String requestStatus;
}
