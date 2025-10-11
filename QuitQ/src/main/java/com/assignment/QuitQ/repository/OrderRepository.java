package com.assignment.QuitQ.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assignment.QuitQ.entities.Order;

public interface OrderRepository extends JpaRepository <Order,Long> {

	List<Order> findByUserId(Long userId);
	
}
