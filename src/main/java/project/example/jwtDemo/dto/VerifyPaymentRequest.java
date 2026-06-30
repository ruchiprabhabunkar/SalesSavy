package project.example.jwtDemo.dto;

import jakarta.validation.constraints.NotNull;

public record VerifyPaymentRequest(
		@NotNull Long localOrderId,
		@NotNull String razorpayPaymentId,
		@NotNull String razorpayOrderId,
		@NotNull String razorpaySignature
		) {

	
	
	
}
