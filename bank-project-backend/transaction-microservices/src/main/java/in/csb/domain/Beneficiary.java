package in.csb.domain;

import javax.persistence.*;
import javax.persistence.Id;

import lombok.*;
import org.springframework.data.annotation.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "beneficiary_details")
@Getter @Setter @AllArgsConstructor @NoArgsConstructor

public class Beneficiary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int beneficiaryId;

    private String name;

    private String userAccountNumber;

    @Column(unique = true)
    private String beneAccountNumber;

    private String ifscCode;

    private String bankName;

    private String branchName;

    private String accountType;

    private int balance;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}