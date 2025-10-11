package com.assignment.QuitQ.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.assignment.QuitQ.dto.JWTAuthResponse;
import com.assignment.QuitQ.dto.LoginDto;
import com.assignment.QuitQ.dto.RegisterDto;
import com.assignment.QuitQ.service.AuthService;



@RestController
@RequestMapping("/api/authenticate")
//@CrossOrigin("http://localhost:3000")
@CrossOrigin("http://localhost:5173")
public class AuthController {
	private AuthService authService;
 
	public AuthController(AuthService authService) {
		this.authService = authService;
	}
 
	@PostMapping(value = { "/login", "/signin" })
	public ResponseEntity<JWTAuthResponse> login(@RequestBody LoginDto dto) {
		JWTAuthResponse token = authService.login(dto);
		/*
		 * JWTAuthResponse jwtAuthResponse = new JWTAuthResponse();
		 * jwtAuthResponse.setAccessToken(token);
		 */
 
		return ResponseEntity.ok(token);
	}
 
	@PostMapping(value = { "/register", "/signup" })
	//response entity to have control over http fully
	public ResponseEntity<String> register(@RequestBody RegisterDto dto) {
		String value = authService.register(dto);
		return new ResponseEntity<>(value, HttpStatus.CREATED);
	}
}