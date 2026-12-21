package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.WalletDTO;
import com.lunarcana.lunarcana.entity.Order;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.entity.Wallet;
import com.lunarcana.lunarcana.entity.WalletTransaction;
import com.lunarcana.lunarcana.exception.BadRequestException;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.OrderItemRepository;
import com.lunarcana.lunarcana.repository.OrderRepository;
import com.lunarcana.lunarcana.repository.UserRepository;
import com.lunarcana.lunarcana.repository.WalletRepository;
import com.lunarcana.lunarcana.repository.WalletTransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Moon Coin cüzdanı.
 * Bakiye sadece burada değişir; her değişiklik bir WalletTransaction kaydı bırakır
 * (böylece bakiye her zaman hareketlerle açıklanabilir).
 */
@Service
public class WalletService {

    private final WalletRepository walletRepository;
    private final WalletTransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public WalletService(WalletRepository walletRepository,
                         WalletTransactionRepository transactionRepository,
                         UserRepository userRepository,
                         OrderRepository orderRepository,
                         OrderItemRepository orderItemRepository) {
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @Transactional
    public WalletDTO getWallet(Long userId) {
        Wallet wallet = getOrCreateWallet(userId);
        var transactions = transactionRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(t -> new WalletDTO.Transaction(
                        t.getId(), t.getAmount(), t.getTransactionType(), t.getDescription(), t.getCreatedAt()))
                .toList();
        return new WalletDTO(wallet.getBalance(), transactions);
    }

    /** Bakiyeye coin ekler (örn. paket satın alındığında) */
    @Transactional
    public void credit(Long userId, int amount, String type, String description) {
        Wallet wallet = getOrCreateWallet(userId);
        wallet.setBalance(wallet.getBalance() + amount);
        walletRepository.save(wallet);
        record(wallet, amount, type, description);
    }

    /** Bakiyeden coin düşer; yetmezse 400 hatası fırlatır */
    @Transactional
    public void debit(Long userId, int amount, String type, String description) {
        Wallet wallet = getOrCreateWallet(userId);
        if (wallet.getBalance() < amount) {
            throw new BadRequestException("Not enough Moon Coins: this costs " + amount
                    + ", your balance is " + wallet.getBalance() + ".");
        }
        wallet.setBalance(wallet.getBalance() - amount);
        walletRepository.save(wallet);
        record(wallet, -amount, type, description);
    }

    /**
     * Kullanıcının cüzdanı yoksa oluşturur.
     * Cüzdan sistemi eklenmeden önce yapılmış siparişlerin coinleri de bir kerelik aktarılır.
     */
    @Transactional
    public Wallet getOrCreateWallet(Long userId) {
        return walletRepository.findByUserId(userId).orElseGet(() -> {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found"));

            Wallet wallet = new Wallet();
            wallet.setUser(user);
            wallet.setBalance(0);
            wallet = walletRepository.save(wallet);

            int previousCoins = 0;
            for (Order order : orderRepository.findByUserIdOrderByCreatedAtDesc(userId)) {
                previousCoins += orderItemRepository.findByOrderId(order.getId())
                        .stream()
                        .mapToInt(i -> i.getProduct().getCoinAmount() * i.getQuantity())
                        .sum();
            }
            if (previousCoins > 0) {
                wallet.setBalance(previousCoins);
                wallet = walletRepository.save(wallet);
                record(wallet, previousCoins, "PURCHASE", "Coins from earlier orders");
            }
            return wallet;
        });
    }

    private void record(Wallet wallet, int amount, String type, String description) {
        WalletTransaction t = new WalletTransaction();
        t.setWallet(wallet);
        t.setUser(wallet.getUser());
        t.setAmount(amount);
        t.setTransactionType(type);
        t.setStatus("COMPLETED");
        t.setDescription(description);
        transactionRepository.save(t);
    }
}
