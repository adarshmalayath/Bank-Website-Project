package in.csb.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.Column;
import javax.validation.constraints.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class LoginDto {

    @NotNull
    @NotBlank
    @Column(name="email")
    private String email;

    @NotNull
    @NotBlank
    @Column(name="user_password")
    private String password;

    
}
