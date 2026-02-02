package com.example.UniqueT.config;

import com.example.UniqueT.modules.auth.model.Admin;
import com.example.UniqueT.modules.auth.model.Role;
import com.example.UniqueT.modules.auth.repository.AdminRepository;
import com.example.UniqueT.modules.auth.repository.RoleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final RoleRepository roleRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(RoleRepository roleRepository,
                           AdminRepository adminRepository,
                           PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Bean
    public CommandLineRunner initializeData() {
        return args -> {
            // Create default roles if they don't exist
            if (roleRepository.count() == 0) {
                log.info("Initializing default roles...");
                
                Role superAdminRole = new Role();
                superAdminRole.setRoleName("SUPER_ADMIN");
                superAdminRole.setPermissions("ALL");
                roleRepository.save(superAdminRole);
                
                Role adminRole = new Role();
                adminRole.setRoleName("ADMIN");
                adminRole.setPermissions("READ,WRITE,UPDATE");
                roleRepository.save(adminRole);
                
                log.info("Default roles created successfully");
            }

            // Create default super admin if no admin exists
            if (adminRepository.count() == 0) {
                log.info("Initializing default super admin...");
                
                Role superAdminRole = roleRepository.findByRoleName("SUPER_ADMIN")
                        .orElseThrow(() -> new RuntimeException("Super Admin role not found"));
                
                Admin superAdmin = new Admin();
                superAdmin.setName("Super Admin");
                superAdmin.setEmail("admin@uniquet.com");
                superAdmin.setPassword(passwordEncoder.encode("admin123")); // Default password
                superAdmin.setRole(superAdminRole);
                
                adminRepository.save(superAdmin);
                
                log.warn("===================================================");
                log.warn("DEFAULT SUPER ADMIN CREATED:");
                log.warn("Email: admin@uniquet.com");
                log.warn("Password: admin123");
                log.warn("PLEASE CHANGE THE PASSWORD IMMEDIATELY!");
                log.warn("===================================================");
            }
        };
    }
}
