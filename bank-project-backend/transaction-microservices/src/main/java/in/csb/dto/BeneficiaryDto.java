package in.csb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.Accessors;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.io.Serializable;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Accessors(chain = true)
public class BeneficiaryDto implements Serializable {

    private int beneficiaryId;

    @NotBlank
    @NotNull
    private String name;

    private String userAccountNumber;

    @NotBlank
    @NotNull
    private String beneAccountNumber;

    @NotBlank
    @NotNull
    private String ifscCode;

    @NotBlank
    @NotNull
    private String bankName;

    @NotBlank
    @NotNull
    private String branchName;

    @NotNull
    private int balance;

    @NotBlank
    @NotNull
    private String accountType;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}