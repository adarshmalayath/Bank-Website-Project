package in.csb.dto;

import in.csb.enums.CardType;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class CardRequestDto {

    private int requestId;

    private String cardHolderName;

    private String accountNumber;

    private String email;

    private String branchName;

    private CardType cardType;

    private String contact;

    private LocalDate appliedAt;

    private String requestStatus;
}
