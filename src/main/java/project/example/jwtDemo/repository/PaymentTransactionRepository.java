package project.example.jwtDemo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.PaymentTransaction;

public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {

}
