package project.example.jwtDemo.service;

import java.util.List;


import org.springframework.stereotype.Service;

import project.example.jwtDemo.dto.ProductRequest;

import project.example.jwtDemo.dto.ProductResponse;
import project.example.jwtDemo.entity.Product;
import project.example.jwtDemo.repository.ProductRepository;


@Service
public class ProductService{	
	private final  ProductRepository repo;
	
	 public ProductService(ProductRepository repo) {	
		super();
		this.repo = repo;
		// TODO Auto-generated constructor stub
	}
	 
	 public ProductResponse addProduct(ProductRequest request) {
		Product p = new Product(
				request.name(),
				request.description(),
				request.price(),
				request.stock(),
				request.category(),
				request.photoUrl()
				);	
	
		Product savedProduct = repo.save(p);
			return mapToResponse(savedProduct);
		}
	
	
	

	
	public ProductResponse updateProduct(Long id, ProductRequest request) {
		Product exitingProduct = repo.findById(id)
				.orElseThrow(()-> new RuntimeException("Product not found with id: " + id));
		  
		exitingProduct.setName(request.name());
		exitingProduct.setDescription(request.description());
		exitingProduct.setPrice(request.price());
		exitingProduct.setPhotoUrl(request.photoUrl());
		exitingProduct.setStock(request.stock());
		exitingProduct.setCategory(request.category());
		Product updateProduct = repo.save(exitingProduct);
		return mapToResponse(updateProduct);
		
	}

	
	public String deleteProduct(Long id) {
		Product existingProduct = repo.findById(id)
				.orElseThrow(()-> new RuntimeException("Product not found: " + id));
		
	   
		
		repo.delete(existingProduct);
		return "product deleted successfully!";
	}

	
	public ProductResponse viewProduct(Long id) {	
		Product product = repo.findById(id)
				.orElseThrow(()-> new RuntimeException("Product not found with id: " + id));
		
		return mapToResponse(product);
	}

	
	public List<ProductResponse>viewAllProduct() {
		
		return repo.findAll()
				.stream()
				.map(this::mapToResponse)
				.toList();
	}

	
	private ProductResponse mapToResponse(Product prod) {
		return new ProductResponse(
				prod.getId(),
		      	prod.getName(),
				prod.getDescription(),
				prod.getPrice(),
				prod.getStock(),
				prod.getCategory(),
				prod.getPhotoUrl()
				
				);
				
	}
	
}
