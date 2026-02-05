package com.example.UniqueT.modules.auth.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class AdminJwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String requestPath = request.getRequestURI();
        String method = request.getMethod();
        log.info("=== JWT Filter: Processing request {} {} ===", method, requestPath);

        // Skip JWT validation for preflight requests
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            log.info("=== JWT Filter: Skipping preflight OPTIONS request ===");
            filterChain.doFilter(request, response);
            return;
        }

        String authHeader = request.getHeader("Authorization");
        log.info("=== JWT Filter: Authorization header present: {} ===", authHeader != null);

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            log.warn("=== JWT Filter: No valid Authorization header found ===");
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);
        log.info("=== JWT Filter: Token extracted (length: {}) ===", token.length());

        try {
            boolean isValid = jwtService.isTokenValid(token);
            log.info("=== JWT Filter: Token validation result: {} ===", isValid);
            
            if (!isValid) {
                log.warn("=== JWT Filter: Token is invalid or expired ===");
                filterChain.doFilter(request, response);
                return;
            }

            String email = jwtService.extractEmail(token);
            String role = jwtService.extractRole(token);
            log.info("=== JWT Filter: Token extracted successfully - Email: {}, Role: {} ===", email, role);

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            List.of(new SimpleGrantedAuthority("ROLE_" + role))
                    );

            authentication.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request)
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);
            log.info("=== JWT Filter: Authentication set in SecurityContext ===");

        } catch (Exception e) {
            log.error("=== JWT Filter: Exception occurred during token processing ===", e);
            filterChain.doFilter(request, response);
            return;
        }

        filterChain.doFilter(request, response);
    }
}
