package in.csb.dto;

import javax.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class GoldLoanRequestDto {
    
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
