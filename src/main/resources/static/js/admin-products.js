function getToken(){
	return localStorage.getItem("token");
}

function ensureAdminAcess(){
	const token = localStorage.getItem("token");
	const role = localStorage.getItem("role");
	
	if(!token || role !== "ADMIN"){
		window.location.replace("/admin-login.html");
		return false;
	}
	return true;	
}

function getProductFromUrl(){
	const params = new URLSearchParams(window.location.search);
	return params.get("id");
}


async function addProduct(event) {
    // Prevent standard form submission behavior
    event.preventDefault();
    
    const messageArea = document.getElementById("messageArea");
    const submitBtn = document.getElementById("submitBtn");
    const originalBtnText = submitBtn.innerText;
	
    const product = {
		
        name: document.getElementById("productName").value,
        description: document.getElementById("productDesc").value,
        price: parseFloat(document.getElementById("productPrice").value),
		stock: document.getElementById("stock").value,
		category: document.getElementById("category").value,
        photoUrl: document.getElementById("productPhoto").value
    };
    
    // Show loading state on button
    submitBtn.innerText = "Adding Product...";
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";
    
    try {
        const response = await fetch("/admin/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
				"Authorization": "Bearer " + getToken() 
            },
            body: JSON.stringify(product)
        });
        
        const result = await response.text();
        
        if(response.ok) {
            messageArea.innerHTML = `<div class="message success">✓ ${result || 'Product added successfully!'}</div>`;
            
            // Optional: Reset form fields after success
            /*document.getElementById("addProductForm").reset();
            const preview = document.getElementById('imagePreview');
            preview.innerHTML = '<span>Image Preview</span>';
            preview.style.borderStyle = 'dashed';*/
			
			setTimeout(() => {
			   window.location.href = "/viewProducts.html";
			 }, 1000);
			
        } else {
            messageArea.innerHTML = `<div class="message error">✗ Failed to add product.</div>`;
        }
        
    } catch (error) {
        console.error(error);
        messageArea.innerHTML = `<div class="message error">✗ Network error: Could not reach the server.</div>`;
    } finally {
        // Restore button state
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = "1";
    }
}


async function loadAllProducts(){
				const messageArea = document.getElementById("messageArea")
		      	const resultArea = document.getElementById("resultArea")
				
				try {
					
					const res = await fetch("/admin/products", {
						headers: {
							"Authorization": "Bearer " + getToken()
						}			
					});
					
					if(res.status===401 || res.status===403){
						window.location.replace("/AdminLogin.html")
						return
					}
					
					/*if(!res.ok){
						messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Unable to fetch products. Server returned status ${res.status}.</div>`;
					    resultArea.innerHTML="";
					    return;
					}*/
					const products = await res.json();
					console.log(products)
					//messageArea.innerHTML=`<div class="message">✓ All products fetched successfully.</div>`
					
					if(!products || products.length === 0){
						resultArea.innerHTML=`<div class="empty-message">No products found in the database.</div>`;
						return;
					}
					
					let row = "";
					products.forEach(product => {
						row += `
						<tr>
						<td><span class="id-badge">${product.id ?? ""}</span></td>
						<td style="font-weight: 600; color: #1a1a1a;">${product.name ?? ""}</td>
						<td style="color: #64748b; font-size: 0.95rem; max-width: 300px;">${product.description ?? ""}</td>
						<td class="price">${product.price ?? "$0.00"}</td>
						
						<td style="font-weight: 600; color: ${product.stock > 0 ? '#27ae60' : '#e74c3c'};">${product.stock ?? 0}</td>
						<td style="color: #475569; font-weight: 500;">${product.category ?? "N/A"}</td>
						<td> 
						<img 
						    class="product-image" 
							src="${product.photoUrl ?? ""}" 
							alt="Product-Img" 
							onerror="this.src='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'"
							/>
						</td>
						<td style="white-space: nowrap;">
                           <a href="/searchProduct.html?id=${product.id}"  class="action-btn view">
						   <i class="fa-solid fa-eye"></i>
						   </a>
					
						  <a class="action-btn edit" href="/UpdateProduct.html?id=${product.id}">
								<i class="fa-solid fa-pen"></i>
						 </a>
							<button class="action-btn delete" onClick=deleteProduct(${product.id})>
								<i class="fa-solid fa-trash"></i>
							</button>
						</td>
						
					
						
						</tr>
						`;
					});
					
					resultArea.innerHTML=`
					<div class="table-wrapper">
					<table>
					<tr>
					<th>ID</th>
					<th>Name</th>
					<th>Description</th>
					<th>Price</th>
					<th>Stocks</th>
					<th>Category</th>
					<th>Preview</th>
					<th>Actions</th>
					</tr>
					${row}
					</table>
					</div>
					`
				}
				catch(e){
					messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Something went wrong while fetching products. Check the console for details.</div>`;
					resultArea.innerHTML="";
					console.error(e)
				}
			}
			
			
			
			
			async function loadProductDetails() {
							const messageArea = document.getElementById("messageArea")
							const resultArea = document.getElementById("resultArea")
							
							
							
							const id = getProductFromUrl();
							console.log(id);
							if(!id) return;
							
							try {
								const res = await fetch(`/admin/products/${id}`, {
									headers:{
										"Authorization": "Bearer " + getToken()
									}
								});
								
								if(res.status===401 || res.status===403){
														window.location.replace("/AdminLogin.html")
														return
													}
							/*	if(!res.ok){
									messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Unable to fetch product. Server returned status ${res.status}.</div>`;
								    resultArea.innerHTML="";
								    return;
								}*/
								
								
								const product = await res.json();
								console.log(product)
								messageArea.innerHTML=`<div class="message">✓  product fetched successfully.</div>`			
								
								resultArea.innerHTML=`
								<div class="table-wrapper">
								<table>
								<tr>
								<th>ID</th>
								<th>Name</th>
								<th>Description</th>
								<th>Price</th>
								<th>Stocks</th>
								<th>Category</th>
								<th>Preview</th>
								</tr>
								<tr>
							      <td><span class="id-badge">${product.id ?? ""}</span></td>
								 <td style="font-weight: 600; color: #1a1a1a;">${product.name ?? ""}</td>
								<td style="color: #64748b; font-size: 0.95rem; max-width: 300px;">${product.description ?? ""}</td>
								<td class="price">${product.price ?? "$0.00"}</td>
								<td style="font-weight: 600; color: ${product.stock > 0 ? '#27ae60' : '#e74c3c'};">${product.stock ?? 0}</td>
								<td style="color: #475569; font-weight: 500;">${product.category ?? "N/A"}</td>
								
								<td> 
									<img 
										 class="product-image" 
										src="${product.photoUrl ?? ""}" 
										alt="Product-Img" 
										onerror="this.src='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'"
															/>
								</td>
						 </tr>
								
								
								
								</table>
								</div>
								`
							}
							catch(e){
								messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Something went wrong while fetching products. Check the console for details.</div>`;
								resultArea.innerHTML="";
								console.error(e)
							}
						}


						
						
						async function prefillEditForm(){
								//const messageArea = document.getElementById("searchMessageArea");
								const id = getProductFromUrl();
								
								try {
									
									const res = await fetch(`/admin/products/${id}`,{
										headers:{
											"Authorization": "Bearer " + getToken()
										}
									});
									
									if(res.status===401 || res.status===403){
										window.location.replace("/AdminLogin.html");
										return;
									}
														/*if(!res.ok){
															messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Unable to fetch product. Server returned status ${res.status}.</div>`;
														    return;
														}*/
														
														const product = await res.json();
														
														
														
														document.getElementById("productId").value=product.id ?? "";
														document.getElementById("productName").value=product.name ?? "";
														document.getElementById("productDesc").value=product.description ?? "";
														document.getElementById("productPrice").value = product.price ?? ""
														document.getElementById("stock").value = product.stock ?? "",
														document.getElementById("category").value = product.category ?? "",
														document.getElementById("productPhoto").value=product.photoUrl ?? ""
													
															
														         const url = product.photoUrl;
														         const preview = document.getElementById('imagePreview');
														         
														         if (url.trim() !== '') {
														             preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.innerHTML='<span style=\\'color:#ef4444;\\'>Invalid Image URL</span>'"/>`;
														             preview.style.borderStyle = 'solid';
														             preview.style.borderColor = '#e2e8f0';
														         } else {
														             preview.innerHTML = '<span>Image Preview</span>';
														             preview.style.borderStyle = 'dashed';
														             preview.style.borderColor = '#cbd5e1';
														         }
																 
															
									
								} catch(e){
									//messageArea.innerHTML=`<div class="message" style="background:#fee2e2; color:#ef4444; border-color:#fecaca;">Something went wrong while fetching products. Check the console for details.</div>`;
							         console.error(e)
								}
							}
							
							async function updateProduct(event) {
							           // Prevent standard form submission behavior
							           event.preventDefault();
							           const id = getProductFromUrl();
							           const messageArea = document.getElementById("messageArea");
							           const submitBtn = document.getElementById("submitBtn");
							           const originalBtnText = submitBtn.innerText;
							           
							           const product = {
										   id:document.getElementById("productId").value,
							               name: document.getElementById("productName").value,
							               description: document.getElementById("productDesc").value,
							               price: parseFloat(document.getElementById("productPrice").value),
										   stock: document.getElementById("stock").value,
										   category: document.getElementById("category").value,
							               photoUrl: document.getElementById("productPhoto").value
							           };		   
							           
							           // Show loading state on button
							           submitBtn.innerText = "Updating Product...";
							           submitBtn.disabled = true;
							           submitBtn.style.opacity = "0.7";
							           
							           try {
							               const response = await fetch(`/admin/products/${id}`, {
							                   method: "PUT",
							                   headers: {
							                       "Content-Type": "application/json",
												   "Authorization": "Bearer " + getToken()
							                   },
							                   body: JSON.stringify(product)
							               });
							               
							               const result = await response.text();
							               
							               if(response.ok) {
							                   messageArea.innerHTML = `<div class="message success">✓ Product updated successfully!</div>`;
							                   setTimeout(()=>{
												window.location.href="/viewProducts.html"
											   },1000)
						
							               } else {
							                   messageArea.innerHTML = `<div class="message error">✗Failed to add product.</div>`;
							               }
							               
							           } catch (error) {
							               console.error(error);
							               messageArea.innerHTML = `<div class="message error">✗ Network error: Could not reach the server.</div>`;
							           } finally {
							               document.getElementById("searchProductId").value=""
							               submitBtn.innerText = originalBtnText;
							               submitBtn.disabled = false;
							               submitBtn.style.opacity = "1";
										   //messageArea.innerText="";
							           }
							       }
								   
		async function deleteProduct(id){
			const confirmed = confirm("Are you sure you want to delete this product?")
			if(!confirmed) return;
			
			const response = await fetch(`/admin/products/${id}`,{
				method:"DELETE",
				headers:{
					"Authorization": "Bearer " + getToken()
				}
			});
			
			if(!response.ok){
				alert("Failed to delete product");
				return;
			}
			
			alert("Product deleted successfully");
			loadAllProducts();
		}		



document.addEventListener("DOMContentLoaded", ()=>{
	if(!ensureAdminAcess) return
	
	const addProductForm = document.getElementById("addProductForm");
	const editProduct = document.getElementById("updateProductForm");
	const productList = document.getElementById("productList");
	const productDetails = document.getElementById("resultArea");
	
	if(addProductForm){
		
		document.getElementById('productPhoto').addEventListener('input', function(e) {
		    const url = e.target.value;
		    const preview = document.getElementById('imagePreview');
		    
		    if (url.trim() !== '') {
		        preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.innerHTML='<span style=\\'color:#ef4444;\\'>Invalid Image URL</span>'"/>`;
		        preview.style.borderStyle = 'solid';
		        preview.style.borderColor = '#e2e8f0';
		    } else {
		        preview.innerHTML = '<span>Image Preview</span>';
		        preview.style.borderStyle = 'dashed';
		        preview.style.borderColor = '#cbd5e1';
		    }
		});
		
		addProductForm.addEventListener("submit", addProduct)
	}
	
	if(productList){
		loadAllProducts()
	}
	
	if(editProduct){
		document.getElementById('productPhoto').addEventListener('input', function(e) {
									   		            const url = e.target.value;
									   					console.log(url);
									   		            const preview = document.getElementById('imagePreview');
									   		            
									   		            if (url.trim() !== '') {
									   		                preview.innerHTML = `<img src="${url}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.parentElement.innerHTML='<span style=\\'color:#ef4444;\\'>Invalid Image URL</span>'"/>`;
									   		                preview.style.borderStyle = 'solid';
									   		                preview.style.borderColor = '#e2e8f0';
									   		            } else {
									   		                preview.innerHTML = '<span>Image Preview</span>';
									   		                preview.style.borderStyle = 'dashed';
									   		                preview.style.borderColor = '#cbd5e1';
									   		            }
									   		        });	
		
		prefillEditForm()
		editProduct.addEventListener("submit", updateProduct)
	}
	
	if(productDetails){
		loadProductDetails()
	}
	
})