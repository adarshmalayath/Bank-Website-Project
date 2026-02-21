package in.csb;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.EnableEurekaClient;

@SpringBootApplication
@EnableEurekaClient
public class TransactionMicroservicesApplication {

	public static void main(String[] args) {
		SpringApplication.run(TransactionMicroservicesApplication.class, args);
	}

}
