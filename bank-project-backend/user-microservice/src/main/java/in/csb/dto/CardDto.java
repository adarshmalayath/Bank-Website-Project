package in.csb.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.YearMonth;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class CardDto {

    private int cardId;

    private String accountNumber;

    private String cardNumber;

    private String nameOnCard;

    private YearMonth cardExpiry;

    private int cardCvv;
}