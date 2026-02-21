package in.csb.domain;

import javax.persistence.*;

import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "Offline_Transactions")
@Getter 
@Setter 
@AllArgsConstructor 
@NoArgsConstructor
public class OfflineData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String beneIFSC;

    private String beneBranchName;

    private String userAccountNumber;

    private String beneAccountNumber;

    private int transAmount;
}
