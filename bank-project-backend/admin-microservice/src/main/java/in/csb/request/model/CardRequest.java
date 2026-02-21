package in.csb.request.model;

import in.csb.enums.CardType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "cardRequestStatus")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class CardRequest {
    @Id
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
