
package in.csb.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.YearMonth;

@Entity
@Table(name = "cardDetails")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int cardId;

    private String accountNumber;
    
    private String cardNumber;

    private String nameOnCard;

    private YearMonth cardExpiry;

    private int cardCvv;


}