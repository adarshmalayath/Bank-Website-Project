package in.csb.domain;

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