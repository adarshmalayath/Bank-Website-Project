package in.bank.notification.response.models;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Setter
@Getter
@AllArgsConstructor
@RequiredArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {

    private final int status;
    private final String message;
    private String details;
    private List<ValidatonError> errors;

    @Setter
    @Getter
    @AllArgsConstructor
    @NoArgsConstructor
    private static class ValidatonError {
        private String field;
        private String message;
    }

    public void addValidationError(String field, String message) {
        if (Objects.isNull(errors)) {
            errors = new ArrayList<>();
        }
        ValidatonError error = new ValidatonError(field, message);
        errors.add(error);
    }

}
