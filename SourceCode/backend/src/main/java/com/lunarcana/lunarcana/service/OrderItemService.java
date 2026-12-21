
package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.entity.OrderItem;
import com.lunarcana.lunarcana.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {

    private final OrderItemRepository orderItemRepository;

    public OrderItemService(OrderItemRepository orderItemRepository) {
        this.orderItemRepository = orderItemRepository;
    }

    public List<OrderItem> getItemsByOrderId(Long orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }

    public Optional<OrderItem> getItemById(Long id) {
        return orderItemRepository.findById(id);
    }

    public OrderItem saveItem(OrderItem orderItem) {
        return orderItemRepository.save(orderItem);
    }

    public void deleteItem(Long id) {
        orderItemRepository.deleteById(id);
    }
}
