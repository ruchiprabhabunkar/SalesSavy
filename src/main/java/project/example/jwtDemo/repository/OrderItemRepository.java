package project.example.jwtDemo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}
