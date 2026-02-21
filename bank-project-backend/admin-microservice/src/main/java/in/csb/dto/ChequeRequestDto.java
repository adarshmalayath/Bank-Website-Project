package in.csb.dto;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class ChequeRequestDto {

    private int chequeReqId;

    private String chequeHolderName;

    private String accountNumber;

    private String email;

    private String branchName;

    private String contact;

    private LocalDate appliedOn;

    private String requestStatus;
}
