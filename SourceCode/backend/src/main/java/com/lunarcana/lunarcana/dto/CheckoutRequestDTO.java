package com.lunarcana.lunarcana.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

/**
 * Sepetten gelen satın alma isteği:
 * { "items": [ { "productId": 2, "quantity": 1 }, ... ] }
 * Fiyatı frontend göndermez; fiyat backend'de veritabanından okunur
 * (böylece kullanıcı tarayıcıda fiyatı değiştirip ucuza alamaz).
 */
public class CheckoutRequestDTO {

    @NotEmpty(message = "Cart cannot be empty")
    private List<@Valid Item> items;

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public static class Item {

        @NotNull(message = "Product ID cannot be empty")
        private Long productId;

        @NotNull(message = "Quantity cannot be empty")
        @Min(value = 1, message = "Quantity must be at least 1")
        private Integer quantity;

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }
}
