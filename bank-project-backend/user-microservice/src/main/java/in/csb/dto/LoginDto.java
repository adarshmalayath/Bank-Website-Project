package in.csb.dto;


import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.*;


@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class LoginDto {

    @NotBlank
    @NotNull
    @NotEmpty(message = "Username is required")
    @Column(name="user_name")
    private String userName;

    @NotBlank
    @NotNull
    @NotEmpty(message = "Password is required")
    @Column(name="user_password")
    private String password;

    
}
