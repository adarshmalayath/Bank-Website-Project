package in.csb.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDate;


@Entity
@Table(name = "admin")
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int adminId;

    private String adminFirstName;

    private String adminLastName;

    private String password;

    private String adminAddress;

    private String email;

    private String adminContact;

    private String adminAltContact;

    private String Designation;

    private String adminBranch;

    private String userName;
}
