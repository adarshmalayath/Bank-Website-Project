package in.csb.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.server.ResponseStatusException;

@ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
public class FieldNotFoundException extends ResponseStatusException {

    private static final long serialVersionUID = 1L;

    public FieldNotFoundException(String message) {
        super(HttpStatus.INTERNAL_SERVER_ERROR, message);
    }

}