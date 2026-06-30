package project.example.jwtDemo.controller;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import project.example.jwtDemo.dto.ProductRequest;

import project.example.jwtDemo.dto.ProductResponse;
import project.example.jwtDemo.service.ProductService;


@RestController
@RequestMapping("/admin/products")
public class ProductController {

	ProductService service;

	public ProductController(ProductService service) {
		super();
		this.service = service;
	}
	
	@PostMapping
	public ResponseEntity<ProductResponse> addProduct(@Valid @RequestBody ProductRequest request) {
		ProductResponse response = service.addProduct(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response); 
		
	}

	@PutMapping("/{id}")
	public ResponseEntity<ProductResponse> updateProduct(@PathVariable Long id,
			                                      @Valid   @RequestBody ProductRequest request) {	
		ProductResponse response = service.updateProduct(id, request);
		return ResponseEntity.ok(response);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Map<String, String>> deleteProduct(@PathVariable Long id) {	
		String message = service.deleteProduct(id); 
		return ResponseEntity.ok(Map.of("message", message));
	}

	@GetMapping("{id}")
	public ResponseEntity<ProductResponse> viewProduct(@PathVariable Long id) {		
		return ResponseEntity.ok(service.viewProduct(id));
	}

	@GetMapping
	public ResponseEntity<List<ProductResponse>> viewAllProduct() {		
		return ResponseEntity.ok(service.viewAllProduct());
	}
	
	
	
}
