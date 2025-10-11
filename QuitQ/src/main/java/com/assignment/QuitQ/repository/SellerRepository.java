package com.assignment.QuitQ.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assignment.QuitQ.entities.Seller;

public interface SellerRepository extends JpaRepository<Seller,Long>{

	static Seller findByName(String sellerName) {
		// TODO Auto-generated method stub
		return null;
	}

}
