package com.assignment.QuitQ.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assignment.QuitQ.entities.Order;
import com.assignment.QuitQ.entities.Payment;

public interface PaymentRepository extends JpaRepository<Payment,Long>{
	Payment findByOrder(Order order);

	Payment findByOrderId(Long id);
}
