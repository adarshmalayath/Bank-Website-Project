package in.csb.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public class InvalidPasswordException extends ResponseStatusException {

    private static final long serialVersionUID = 1L;
    public InvalidPasswordException(String message) {
        super(HttpStatus.NOT_FOUND, message);
    }
}