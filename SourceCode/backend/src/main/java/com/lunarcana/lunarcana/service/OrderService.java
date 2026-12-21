package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.CheckoutRequestDTO;
import com.lunarcana.lunarcana.dto.OrderDTO;
import com.lunarcana.lunarcana.dto.OrderItemDTO;
import com.lunarcana.lunarcana.entity.Order;
import com.lunarcana.lunarcana.entity.OrderItem;
import com.lunarcana.lunarcana.entity.Product;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.exception.BadRequestException;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.OrderItemRepository;
import com.lunarcana.lunarcana.repository.OrderRepository;
import com.lunarcana.lunarcana.repository.ProductRepository;
import com.lunarcana.lunarcana.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final WalletService walletService;

    public OrderService(OrderRepository orderRepository,
                        OrderItemRepository orderItemRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository,
                        WalletService walletService) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.walletService = walletService;
    }

    /**
     * Sepeti satın alır.
     * @Transactional: adımlardan biri hata verirse (örn. stok yetmezse)
     * yapılan her şey geri alınır; yarım sipariş veya yanlış stok oluşmaz.
     */
    @Transactional
    public OrderDTO checkout(Long userId, CheckoutRequestDTO request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        BigDecimal total = BigDecimal.ZERO;
        List<OrderItem> items = new ArrayList<>();

        for (CheckoutRequestDTO.Item line : request.getItems()) {
            Product product = productRepository.findById(line.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + line.getProductId()));

            if (product.getStock() < line.getQuantity()) {
                throw new BadRequestException("Not enough stock for " + product.getName()
                        + " (only " + product.getStock() + " left).");
            }

            // Stoktan düş
            product.setStock(product.getStock() - line.getQuantity());

            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setQuantity(line.getQuantity());
            item.setUnitPrice(product.getPrice()); // o anki fiyatı sabitle
            items.add(item);

            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(line.getQuantity())));
        }

        // Cüzdan, sipariş kaydedilmeden önce oluşturulur
        // (aksi halde yeni sipariş "eski sipariş" sayılıp iki kez eklenirdi)
        walletService.getOrCreateWallet(userId);

        Order order = new Order();
        order.setUser(user);
        order.setTotalAmount(total);
        order.setStatus("PAID");
        Order saved = orderRepository.save(order);

        for (OrderItem item : items) {
            item.setOrder(saved);
            orderItemRepository.save(item);
        }

        OrderDTO dto = toDTO(saved);
        // Satın alınan coinleri cüzdana ekle
        walletService.credit(userId, dto.getTotalCoins(), "PURCHASE", "Order #" + saved.getId());
        return dto;
    }

    /** Kullanıcının kendi siparişleri, en yeni en üstte */
    @Transactional(readOnly = true)
    public List<OrderDTO> getOrdersForUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    private OrderDTO toDTO(Order order) {
        List<OrderItemDTO> itemDTOs = orderItemRepository.findByOrderId(order.getId())
                .stream()
                .map(i -> new OrderItemDTO(
                        i.getProduct().getId(),
                        i.getProduct().getName(),
                        i.getQuantity(),
                        i.getUnitPrice(),
                        i.getProduct().getCoinAmount() * i.getQuantity()))
                .toList();

        int totalCoins = itemDTOs.stream().mapToInt(OrderItemDTO::getCoins).sum();

        OrderDTO dto = new OrderDTO(
                order.getId(),
                order.getUser().getId(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getCreatedAt());
        dto.setTotalCoins(totalCoins);
        dto.setItems(itemDTOs);
        return dto;
    }
}
