package com.lotuswolf.backend.dto.response;

public class LoginResponseDTO {
    private String token;
    private String email;
    private String firstName;

    public LoginResponseDTO(String token, String email, String firstName) {
        this.token = token;
        this.email = email;
        this.firstName = firstName;
    }

    public String getToken() {
        return token;
    }

    public String getEmail() {
        return email;
    }

    public String getFirstName() {
        return firstName;
    }
}
