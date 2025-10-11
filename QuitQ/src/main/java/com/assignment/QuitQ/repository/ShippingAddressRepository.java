package com.assignment.QuitQ.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assignment.QuitQ.entities.ShippingAddress;

public interface ShippingAddressRepository extends JpaRepository<ShippingAddress,Long>{
	List<ShippingAddress> findByUserId(Long userId);
}
