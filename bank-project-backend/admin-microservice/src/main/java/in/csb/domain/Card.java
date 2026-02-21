package in.csb.domain;

import in.csb.enums.CardType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "cardRequest")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class Card {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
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
