package project.example.jwtDemo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import project.example.jwtDemo.dto.ProductResponse;
import project.example.jwtDemo.service.ProductService;

@RestController
@RequestMapping("/products")
public class CustomeProductController {

	private final ProductService productService;

	public CustomeProductController(ProductService productService) {
		super();
		this.productService = productService;
	}
	
	@GetMapping
	public ResponseEntity<List<ProductResponse>> viewAllProduct(){
		return ResponseEntity.ok(productService.viewAllProduct());
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<ProductResponse> viewProduct(@PathVariable Long id){
		return ResponseEntity.ok(productService.viewProduct(id));
	}
	
	
}
