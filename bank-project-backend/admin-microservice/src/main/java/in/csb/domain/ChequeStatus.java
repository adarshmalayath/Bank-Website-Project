package in.csb.domain;

import java.time.LocalDate;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Entity
@Table(name="cheque_status")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class ChequeStatus {

    @Id
    private int chequeReqId;

    private String chequeHolderName;

    private String accountNumber;

    private String email;

    private String branchName;

    private String contact;

    private LocalDate appliedOn;

    private String requestStatus;
}
