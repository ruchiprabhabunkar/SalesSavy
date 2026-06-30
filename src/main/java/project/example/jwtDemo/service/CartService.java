package project.example.jwtDemo.service;

import java.math.BigDecimal;
import java.security.PublicKey;
import java.util.List;

import javax.management.RuntimeErrorException;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import project.example.jwtDemo.config.AdminSeeder;
import project.example.jwtDemo.dto.AddToCartRequest;
import project.example.jwtDemo.dto.CartItemResponse;
import project.example.jwtDemo.dto.CartResponse;
import project.example.jwtDemo.dto.UpdateCartRequest;
import project.example.jwtDemo.entity.CartItem;
import project.example.jwtDemo.entity.Product;
import project.example.jwtDemo.entity.User;
import project.example.jwtDemo.repository.CartItemRepository;
import project.example.jwtDemo.repository.ProductRepository;
import project.example.jwtDemo.repository.UserRepository;

@Service
public class CartService {

    private final AdminSeeder adminSeeder;

	private final CartItemRepository cartItemRepository;
	private final ProductRepository productRepository;
	private final UserRepository userRepository;
	
	
	public CartService(CartItemRepository cartItemRepository, ProductRepository productRepository,
			UserRepository userRepository, AdminSeeder adminSeeder) {
		super();
		this.cartItemRepository = cartItemRepository;
		this.productRepository = productRepository;
		this.userRepository = userRepository;
		this.adminSeeder = adminSeeder;
	}
	
	
	public String addTocart(AddToCartRequest request) {
		
		User user = getCurrentUser();
		
		Product product = productRepository.findById(request.productId())
				.orElseThrow(()-> new RuntimeException("Product not with id: " + request.productId()));
		
		if(request.quantity() > product.getStock()) {
			throw new RuntimeException("Requested quantity exceeds available stocks");
		}
		
		CartItem cartItem = cartItemRepository.findByUserAndProduct(user, product)
				.orElse(null);
		
		if(cartItem != null) {
			int newQuantity = cartItem.getQuantity() + request.quantity();
			
			if(newQuantity > product.getStock()) {
				throw new RuntimeException("Requested quantity exceeds available stocks");
			}
			
			cartItem.setQuantity(newQuantity);
			cartItemRepository.save(cartItem);
			return "Product quantity updated in cart";
		}
		
	     CartItem newCartItem = new CartItem(user, product, request.quantity());
	     cartItemRepository.save(newCartItem);
	     
	     return "Product added to cart successfully";
		
		
	}
	
	public CartResponse getCart() {
		User user = getCurrentUser();
		
		List<CartItemResponse> items = cartItemRepository.findByUser(user)
				.stream()
				.map(this::mapToCartItemResponse)
				.toList();
		
		BigDecimal totalAmount = items.stream()
				.map(CartItemResponse::subtotal)
				.reduce(BigDecimal.ZERO, BigDecimal::add);
		
		return new CartResponse(items, totalAmount);
	}
	
	
	public String updateCartItem(Long cartItemId, UpdateCartRequest request) {
		User user = getCurrentUser();
		
		CartItem cartItem = cartItemRepository.findByIdAndUser(cartItemId, user)
				.orElseThrow(()-> new RuntimeException("Cart item not found"));
		
		if(request.quantity() > cartItem.getProduct().getStock()) {
			throw new RuntimeException("Required quantity exceeds available stocks");
		}
		
		cartItem.setQuantity(request.quantity());
		cartItemRepository.save(cartItem);
		
		return "Cart item updated successfully";
	}
	
	public String removeCartItem(Long cartItemId) {
		User user = getCurrentUser();
		CartItem cartItem = cartItemRepository.findByIdAndUser(cartItemId, user)
				.orElseThrow(()-> new RuntimeException("Cart item not found"));
		
		cartItemRepository.delete(cartItem);
		return "Cart Item removed succcessfully";
	}
	
	
	
	private User getCurrentUser() {
		String username = SecurityContextHolder.getContext().getAuthentication().getName();
		
		return userRepository.findByUsername(username)
				.orElseThrow(()-> new RuntimeException("Logged in user not found"));
	}
	
	
	
	private CartItemResponse mapToCartItemResponse(CartItem cartItem) {
		
		Product product = cartItem.getProduct();
		BigDecimal subTotal = product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
		
		
		return new CartItemResponse(
				cartItem.getId(),
				product.getId(),
				product.getName(),
				product.getPrice(),
				cartItem.getQuantity(),
			    subTotal,
			    product.getCategory(),
			    product.getPhotoUrl()
			    );
	}
	
	
}
