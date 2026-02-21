package in.csb.domain;

import in.csb.dto.AccountDto;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private boolean tokensMatch; // added tokensMatch property

    public AuthResponse(String token) {
        this.token = token;
    }
}