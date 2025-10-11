package com.assignment.QuitQ.service;

import com.assignment.QuitQ.dto.JWTAuthResponse;
import com.assignment.QuitQ.dto.LoginDto;
import com.assignment.QuitQ.dto.RegisterDto;

public interface AuthService {
	JWTAuthResponse login(LoginDto dto);
	String register(RegisterDto dto);
}
