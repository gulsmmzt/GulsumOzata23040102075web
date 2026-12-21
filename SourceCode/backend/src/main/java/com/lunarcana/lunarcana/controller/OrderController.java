package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.CheckoutRequestDTO;
import com.lunarcana.lunarcana.dto.OrderDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderDTO> checkout(@AuthenticationPrincipal AuthUser user,
                                             @Valid @RequestBody CheckoutRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.checkout(user.id(), request));
    }

    @GetMapping("/my")
    public List<OrderDTO> myOrders(@AuthenticationPrincipal AuthUser user) {
        return orderService.getOrdersForUser(user.id());
    }
}
