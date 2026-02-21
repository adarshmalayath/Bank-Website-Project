package in.csb.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.server.ResponseStatusException;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class UserDoesNotExistException extends ResponseStatusException {

    private static final long serialVersionUID = 1L;

    public UserDoesNotExistException(String message) {
        super(HttpStatus.NOT_FOUND, message);
    }
}
