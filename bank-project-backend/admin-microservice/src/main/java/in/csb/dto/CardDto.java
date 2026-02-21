package in.csb.dto;

import in.csb.enums.CardType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.time.LocalDate;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class CardDto {

    private int requestId;
    @NotBlank
    @NotNull
    private String cardHolderName;
    @NotBlank
    @NotNull
    private String accountNumber;
    @NotBlank
    @NotNull
    @Email
    private String email;

    @NotBlank
    @NotNull
    private String branchName;

    private CardType cardType;

    @NotBlank
    @NotNull
    @Size(min=10, max=10)
    private String contact;

    private LocalDate appliedAt;

    private String requestStatus;

}
