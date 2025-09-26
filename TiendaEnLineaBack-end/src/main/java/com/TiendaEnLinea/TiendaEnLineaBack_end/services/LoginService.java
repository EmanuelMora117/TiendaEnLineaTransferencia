package com.TiendaEnLinea.TiendaEnLineaBack_end.services;

import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.TiendaEnLinea.TiendaEnLineaBack_end.security.JwtUtil;

@Service
public class LoginService {
	
	@Autowired
    private JwtUtil jwtUtil;

	
	public ResponseEntity<?> validateLogin(String username, String password){
		System.out.println("hola");
	        if ("admin".equals(username) && "12345678em".equals(password)) {
	            String token = jwtUtil.generateToken(username);
	            return ResponseEntity.ok(Map.of("token", token));
	        }
	        return ResponseEntity.status(401).body("Credenciales inválidas");
		
	}
}

