
  package com.assignment.QuitQ.service;
  
  import java.util.List;
  
  import com.assignment.QuitQ.dto.CartItemDTO;
  
  public interface CartItemService { CartItemDTO createCartItem(CartItemDTO
  cartItemDTO); CartItemDTO getCartItemById(Long id); List<CartItemDTO>
  getAllCartItems(); CartItemDTO updateCartItem(Long id, CartItemDTO
  cartItemDTO); void deleteCartItem(Long id); }
 