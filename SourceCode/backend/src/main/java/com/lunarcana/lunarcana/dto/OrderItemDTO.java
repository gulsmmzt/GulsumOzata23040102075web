package com.lunarcana.lunarcana.dto;

import java.math.BigDecimal;

/** Geçmiş sayfasında siparişin içindeki tek bir satır */
public class OrderItemDTO {

    private Long productId;
    private String productName;
    private Integer quantity;
    private BigDecimal unitPrice;
    private Integer coins;

    public OrderItemDTO(Long productId, String productName, Integer quantity,
                        BigDecimal unitPrice, Integer coins) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.coins = coins;
    }

    public Long getProductId() {
        return productId;
    }

    public String getProductName() {
        return productName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public Integer getCoins() {
        return coins;
    }
}
