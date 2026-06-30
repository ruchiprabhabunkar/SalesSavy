function ensureCustomer(){
	const token = localStorage.getItem("token");
	const role = localStorage.getItem("role");
	const username = localStorage.getItem("username");
	
	if(!token || role !== "USER"){
		window.location.replace("/customerLogin.html");
		return false;
	}
	
	const welcome = document.getElementById("welcomeText");
	if(welcome){
		welcome.innerText= `Welcome ${username} to our Sales Savy Products`;
	}
	return true;
}


function getToken(){
	return localStorage.getItem("token");
	
}


function goToCart(){
	window.location.href="/view_cart.html"
}

function goBackToShopping() {
  window.location.href = "/customer_home.html";
}



function startShopping(){
	loadProducts();
}

async function loadProducts(){
	const response = await fetch("/products", {
		headers: {
			"Authorization": "Bearer " + getToken()
		}
	})

	if (response.status===401){
		logout();
		return;
	}
	
	if(response.status===403){
		alert("Access denied to products");
		
		return;
	}
	
	const products = await response.json();
	
	
	const shoppingSection =  document.getElementById("shoppingSection");
	const productList = document.getElementById("productList");
	document.getElementById("totalProduct").innerText = `Showing ${products.length} items`
	
	
	if(shoppingSection){
		shoppingSection.style.display= "block";
		setTimeout(() => {
		                 shoppingSection.scrollIntoView({ behavior: 'smooth' });
		             }, 10);
	}
	
	
	if(!products.length){
		productList.innerHTML = "<p>No Product found</p>"
		return;
	}	
	let html = "";
	
   	products.forEach(product => {
		html+=
		`<div class="product-item">
		                   <img src="${product.photoUrl}" alt="${product.name}" class="product-image">
		                   <div class="product-details">
						   <div class="product-category"><i class="fa-solid fa-smile"></i> ${product.category}</div>
		                       <div class="product-title">${product.name}</div>
		                       <div class="product-desc">${product.description}</div>
		                       <div class="product-price">${product.price}</div>
							   
		                   </div>
		                   <div class="product-actions">
		                      <span class="stock-badge"><i class="fa-solid fa-box"></i> ${product.stock}</span>
		                       <button class="btn-add-cart" onclick="addToCart(${product.id})">
		                           <i class="fa-solid fa-cart-plus"></i>Add to Cart
		                       </button>
		                   </div>
		               </div>`
	})
	
	productList.innerHTML= html;
	
}

async function addToCart(productId){
	const response  = await fetch("/customer/cart", {
		method: "POST",
		headers:{
			"Content-Type": "application/json",
			"Authorization": "Bearer " + getToken()
		},
		body: JSON.stringify({
			productId: productId,
			quantity: 1
		})	
	});
	//const text = await response.text();

	
	//try{
		const result = await response.json().catch(()=>({}));
		console.log(result)
		//const result = JSON.parse(text);
		//message = result.message;
	
		
	//}
	/* catch(error){
		message = text
		
	}*/

	if(response.status === 401){
		logout();
		return
	}
	
	if(!response.ok){
		alert(result.message || "Failed to add product to cart");
		
		return
	}
	
	alert(result.message ||"Product added to cart");

	}
	
async function loadCart(){
	const response = await fetch("/customer/cart",{
		headers: {
			"Authorization": "Bearer " + getToken()
		}
	});
	
	
	
	if(response.status=== 401){
		logout();
		return;
	}
	
	if(response.status===403){
		alert("Access denied to cart");
		return;
	}
	
	const cart = await response.json().catch(()=>({}));
	
	const cartList = document.getElementById("cartList");

	const cartTotal = document.getElementById("cartTotal");
	const checkoutBtn = document.getElementById("checkoutBtn");
	
	if(!cartList) return;
	
	if(!cart.items.length) {
		cartList.innerHTML = "<p class=''>Your cart is empty please add products</p>"
		cartTotal.innerText="";
		if(checkoutBtn) checkoutBtn.style.display="none"
		return;
	}
	
	let html = "";
	
	cart.items.forEach(item=>{
		html+=
		`		<div class="cart-item" data-price="299.99">
		    <img src="${item.imageUrl}" alt="${item.productName}" class="cart-item-img">
		    <div class="cart-item-details">
		        <div class="cart-item-title">${item.productName}</div>
		        <div class="cart-item-desc">
		            <span style="color: var(--primary-color); font-weight: 500;">${item.price}</span> <span style="color: #cbd5e1;">|</span>
		            Qty: <input type="number" class="qty-input" value="${item.quantity}" id="qty-${item.cartItemId}" min="1" max="10" onchange="updateCartItem(${item.cartItemId})">
		        </div>
		    </div>
		    <div class="cart-item-price">${item.subtotal}</div>
		    <button class="btn-remove" title="Remove item" onclick="removeCartItem(${item.cartItemId})"><i class="fa-solid fa-trash"></i></button>
		</div>
`
	});
	
cartList.innerHTML = html;
cartTotal.innerText= `Total: ₹${cart.totalAmount}`;
//document.getElementById("cart-count").innerText = cart.items.length;
console.log(cart.items.length)
	
}

async function updateCartItem(cartItemId){
	const quantity = document.getElementById(`qty-${cartItemId}`).value;
	
	
	
	const response = await fetch(`/customer/cart/${cartItemId}`, {
		method: "PUT",
		headers:{
			"Content-Type": "application/json",
			"Authorization": "Bearer " + getToken()
		},
		body: JSON.stringify({
			quantity: Number(quantity)
		})
	});
	
	const result = await response.json().catch(()=>({}));
	
	if(!response.ok){
		alert(result.message || "Failed to update cart item");
		return;
	}
	
	//alert(result.massage || "Cart updated");
	loadCart();
}

async function removeCartItem(cartItemId) {
	const response = await fetch(`/customer/cart/${cartItemId}`,{
		method:"DELETE",
		headers:{
			"Authorization": "Bearer " + getToken()
		}
	});
	
	const result = await response.json();
	
	if(!response.ok){
		alert(result.message || "Failed to remove cart item");
		return;
	}
	
	alert(result.message || "Item removed from cart");
	loadCart()
}


	


	
async function checkout(){
	if(typeof Razorpay === "undefined"){
		alert("Razorpay SDK not loaded");
		return;
	}
	
	const createOrderResponse = await fetch("/customer/payment/create-order", {
		method: "POST",
		headers: {
			"Authorization": "Bearer " + getToken()
		}
	});
	
	if(createOrderResponse.status === 401){
		logout();
		return;
	}
	
	const orderData = await createOrderResponse.json().catch(()=>({}));
	
	if(!createOrderResponse.ok){
		alert(orderData.message || "Failed to create payment order");
		return;
	}
	
	const username = localStorage.getItem("username") || "Customer";
	
	const options = {
		
		key: orderData.keyId,
		amount: orderData.amount,
		currency: orderData.currency,
		name: "JWT Demo Store",
		description: "Cart Payment",
		order_id: orderData.razorpayOrderId,
		handler: async function (response){
			const verifyResponse = await fetch("/customer/payment/verify",{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Authorization": "Bearer " + getToken()
				},
				body: JSON.stringify({
					localOrderId: orderData.localOrderId,
					razorpayPaymentId: response.razorpay_payment_id,
					razorpayOrderId: response.razorpay_order_id,
					razorpaySignature: response.razorpay_signature
				})
			});
			
			const verifyResult = await verifyResponse.json().catch(()=>({}));
			
			if(!verifyResponse.ok){
				alert(verifyResult.message || "Payment verification failed");
				return;
			}
			
			alert(verifyResult.message || "Payment successful");
			window.location.href = "/customer_home.html";		
		},
		prefill:{
			name: username
		},
		theme: {
			color: "#2563eb"
		}
	};
	const rzp = new Razorpay(options);
	rzp.on("payment.failed", function (){
		alert("Paymenr failed")
	});
	
	rzp.open();	
}	
	

function logout(){
		localStorage.removeItem("token");
		localStorage.removeItem("username");
		localStorage.removeItem("role");
		window.location.replace("/index.html")
	}
	

document.addEventListener("DOMContentLoaded", () => {
  if (!ensureCustomer()) return;

  if (document.getElementById("cartList")) {
    loadCart();
  }
});  