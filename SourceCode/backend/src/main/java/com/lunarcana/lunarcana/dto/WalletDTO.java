package com.lunarcana.lunarcana.dto;

import java.time.LocalDateTime;
import java.util.List;

/** Cüzdan bakiyesi ve coin hareketleri */
public class WalletDTO {

    private Integer balance;
    private List<Transaction> transactions;

    public WalletDTO(Integer balance, List<Transaction> transactions) {
        this.balance = balance;
        this.transactions = transactions;
    }

    public Integer getBalance() {
        return balance;
    }

    public List<Transaction> getTransactions() {
        return transactions;
    }

    /** Tek bir coin hareketi: + yükleme veya - harcama */
    public record Transaction(Long id, Integer amount, String type, String description, LocalDateTime createdAt) {
    }
}
