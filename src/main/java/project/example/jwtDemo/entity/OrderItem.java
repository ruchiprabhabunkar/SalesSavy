package project.example.jwtDemo.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "order_items")
public class OrderItem {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne(optional = false)
	@JoinColumn(name = "order_id")
	private PurchaseOrder order;
	
	@ManyToOne(optional = false)
	@JoinColumn(name = "product_id")
	private Product product;
	
	
	@Column(nullable = false)
	private Integer quantity;
	
	@Column(nullable = false, precision = 12, scale = 2)
	private BigDecimal priceAtPurchase;

	public OrderItem() {
		super();
		// TODO Auto-generated constructor stub
	}

	public OrderItem(PurchaseOrder order, Product product, Integer quantity, BigDecimal priceAtPurchase) {
		super();
		this.order = order;
		this.product = product;
		this.quantity = quantity;
		this.priceAtPurchase = priceAtPurchase;
	}

	public Long getId() {
		return id;
	}


	public PurchaseOrder getOrder() {
		return order;
	}

	public void setOrder(PurchaseOrder order) {
		this.order = order;
	}

	public Product getProduct() {
		return product;
	}

	public void setProduct(Product product) {
		this.product = product;
	}

	public Integer getQuantity() {
		return quantity;
	}

	public void setQuantity(Integer quantity) {
		this.quantity = quantity;
	}

	public BigDecimal getPriceAtPurchase() {
		return priceAtPurchase;
	}

	public void setPriceAtPurchase(BigDecimal priceAtPurchase) {
		this.priceAtPurchase = priceAtPurchase;
	}
	
	
	

}
