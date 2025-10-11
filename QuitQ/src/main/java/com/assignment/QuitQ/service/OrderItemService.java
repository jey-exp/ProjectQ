
  package com.assignment.QuitQ.service;
  
  import java.util.List;
  
  import com.assignment.QuitQ.dto.OrderItemDTO;
  
  public interface OrderItemService { OrderItemDTO createOrderItem(OrderItemDTO
  orderItemDTO); OrderItemDTO getOrderItemById(Long id); List<OrderItemDTO>
  getAllOrderItems(); OrderItemDTO updateOrderItem(Long id, OrderItemDTO
  orderItemDTO); void deleteOrderItem(Long id); }
 