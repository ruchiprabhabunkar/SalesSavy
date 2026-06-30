package project.example.jwtDemo.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.PurchaseOrder;
import project.example.jwtDemo.entity.User;

public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {

	Optional<PurchaseOrder> findByIdAndUser(Long id, User user);
	
}
