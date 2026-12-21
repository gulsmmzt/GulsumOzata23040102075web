package com.lunarcana.lunarcana.exception;

/** E-posta veya şifre yanlışsa -> 401 */
public class UnauthorizedException extends RuntimeException {

    public UnauthorizedException(String message) {
        super(message);
    }
}
