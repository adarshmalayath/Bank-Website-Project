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
public class AdminDto {

    private int adminId;
    @NotBlank
    @NotNull
    private String adminFirstName;
    @NotBlank
    @NotNull
    private String adminLastName;

    @NotBlank
    @NotNull
    private String password;

    @NotBlank
    @NotNull
    private String adminAddress;

    @NotBlank
    @NotNull
    @Email
    @Column(unique = true)
    private String email;

    @NotBlank
    @NotNull
    private String adminContact;

    @NotBlank
    @NotNull
    private String adminAltContact;

    @NotBlank
    @NotNull
    private String Designation;

    @NotBlank
    @NotNull
    private String adminBranch;

    @NotBlank
    @NotNull
    private String userName;

    private byte[] pwdKey;

}
