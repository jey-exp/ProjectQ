
  package com.assignment.QuitQ.service;
  
  import java.util.List;
  
  import com.assignment.QuitQ.dto.SellerDTO;
  
  public interface SellerService { SellerDTO createSeller(SellerDTO sellerDTO);
  SellerDTO getSellerById(Long id); List<SellerDTO> getAllSellers(); SellerDTO
  updateSeller(Long id, SellerDTO sellerDTO); void deleteSeller(Long id); }
 