package com.assignment.QuitQ.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.assignment.QuitQ.entities.CartItem;

public interface CartItemRepository extends JpaRepository <CartItem,Long>{

}
