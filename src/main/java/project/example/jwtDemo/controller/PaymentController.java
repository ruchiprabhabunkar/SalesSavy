package project.example.jwtDemo.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import project.example.jwtDemo.dto.CreatePaymentOrderResponse;
import project.example.jwtDemo.dto.VerifyPaymentRequest;
import project.example.jwtDemo.service.PaymentService;

@RestController
@RequestMapping("/customer/payment")
public class PaymentController {

	private final PaymentService paymentService;

	public PaymentController(PaymentService paymentService) {
		super();
		this.paymentService = paymentService;
	}
	
	@PostMapping("/create-order")
	public ResponseEntity<CreatePaymentOrderResponse> createOrder(){
		return ResponseEntity.ok(paymentService.createPaymentOrder());
	}
	
	@PostMapping("/verify")
	public ResponseEntity<Map<String, String>> verifyPayment(@Valid @RequestBody VerifyPaymentRequest request){
		String message = paymentService.verifyPayment(request);
		return ResponseEntity.ok(Map.of("message", message));
	}
	
}
