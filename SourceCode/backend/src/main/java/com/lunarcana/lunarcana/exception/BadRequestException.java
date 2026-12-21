package com.lunarcana.lunarcana.exception;

/** Kullanıcının gönderdiği veri kabul edilemezse (örn. e-posta zaten kayıtlı) -> 400 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
