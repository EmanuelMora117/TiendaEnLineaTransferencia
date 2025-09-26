package com.TiendaEnLinea.TiendaEnLineaBack_end.controllers;

import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.TiendaEnLinea.TiendaEnLineaBack_end.security.JwtUtil;

@RestController
@RequestMapping("/cart")
public class CartController {

	@Autowired
	private JwtUtil jwtUtil;

	@GetMapping("/confirmPayment")
	public ResponseEntity<Map<String, String>> cartProducts(@RequestHeader("Authorization") String authHeader) {
	    String token = authHeader.replace("Bearer ", "");
	    if (jwtUtil.validateToken(token)) {
	        String user = jwtUtil.getUsername(token);
	        return ResponseEntity.ok(Map.of("message", "Pago exitoso"));
	    } else {
	        return ResponseEntity.status(401).body(Map.of("error", "Token inválido"));
	    }
	}

}
