package project.example.jwtDemo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.CartItem;
import project.example.jwtDemo.entity.User;
import project.example.jwtDemo.entity.Product;


public interface CartItemRepository extends JpaRepository<CartItem, Long> {

	List<CartItem> findByUser(User user);
	
	Optional<CartItem>findByUserAndProduct(User user, Product product);
	
	Optional<CartItem>findByIdAndUser(Long id, User user);
	
	void deleteByUser(User user);
	
}
