package in.bank.notification.domain;

import lombok.*;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;


@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmailDto {
	@NotBlank
	@NotNull
	@Email
	private String to;

	@NotBlank
	@NotNull
	private String subject;

	@NotBlank
	@NotNull
	private String text;
}

