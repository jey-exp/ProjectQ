package com.assignment.QuitQ.service;

import com.assignment.QuitQ.dto.WishlistProductDTO;
import com.assignment.QuitQ.dto.WishlistRequestDTO;

import java.util.List;

public interface WishlistService {
    String addToWishlist(WishlistRequestDTO dto);
    List<WishlistProductDTO> getWishlistByUserId(Long userId);
    String removeFromWishlist(WishlistRequestDTO dto);
}