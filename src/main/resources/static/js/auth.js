async function registerUser(event){
	event.preventDefault();
	
	const data = {
		name: document.getElementById("name").value,
		username: document.getElementById("username").value,
		password: document.getElementById("password").value
	};
	
	console.log(data)
	const response = await fetch("/auth/register", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify(data)
	});	
	const result = await response.json().catch(()=>({}));
	document.getElementById("message").innerText = result.message || "Registration Completed";
	
	
	if (response.ok){
		setTimeout(()=>{
			window.location.href = "/CustomerLogin.html"
		}, 1000);
	}
}

async function loginUser(event, isAdminLogin = false){
	event.preventDefault();
	
	const data = {
		username: document.getElementById("username").value,
		password: document.getElementById("password").value
		
	};
	const response = await fetch("/auth/login",{
	method: "POST",
	headers:{
		"Content-Type":"application/json"
	},
	body:JSON.stringify(data)
	});
	
	const result = await response.json().catch(()=>({}));
	
	if (!response.ok){
		document.getElementById("message").innerText= "Invalid Credentials";
		return;
	}
	
	localStorage.setItem("token", result.token);
	localStorage.setItem("username", result.username);
	localStorage.setItem("role", result.role);
	
	if(result.role ==="ADMIN"){
		window.location.href = "/admin_home.html";
		
	} else{
		window.location.href = "/customer_home.html";
	}	
}


document.addEventListener("DOMContentLoaded", ()=>{
	const sigupForm = document.getElementById("signupForm");
	const loginForm = document.getElementById("loginForm");
	const adminLoginForm = document.getElementById("adminLoginForm");
	
	if(sigupForm){
		sigupForm.addEventListener("submit", registerUser)
	}
	if (loginForm){
		loginForm.addEventListener("submit", (e)=>loginUser(e,false));
	}
	if(adminLoginForm){
		adminLoginForm.addEventListener("submit", (e)=>loginUser(e,true));
	}
	
})