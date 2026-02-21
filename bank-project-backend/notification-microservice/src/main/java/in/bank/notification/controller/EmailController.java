package in.bank.notification.controller;

import in.bank.notification.domain.EmailDto;
import in.bank.notification.service.EmailService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import javax.mail.MessagingException;
import javax.validation.Valid;

import java.util.HashMap;
import java.util.Map;


@RequestMapping("/api/email/notifications")
@RestController
public class EmailController {
	private final EmailService emailService;


	@Autowired
	public EmailController(EmailService emailService) {
		this.emailService = emailService;
	}

	@PostMapping
	public ResponseEntity<Map<String, String>>  sendEmail(@Valid @RequestBody EmailDto emailDto) {

		Map<String, String> response = new HashMap<>();
		response.put("status", "200");
		response.put("message", "Email sent successfully");

		try {
			emailService.sendEmail(emailDto);
		} catch (MessagingException e) {
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
		return new ResponseEntity<>(response, HttpStatus.OK);
	}
}