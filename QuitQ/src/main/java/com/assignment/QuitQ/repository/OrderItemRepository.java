package com.assignment.QuitQ.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.assignment.QuitQ.entities.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

	void deleteAllByOrderId(Long id);

}
