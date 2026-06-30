package project.example.jwtDemo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import project.example.jwtDemo.entity.Product;




public interface ProductRepository extends JpaRepository<Product, Long>{
	
}
