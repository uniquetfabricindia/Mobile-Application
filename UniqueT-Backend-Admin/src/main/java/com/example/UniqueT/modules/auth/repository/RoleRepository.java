package com.example.UniqueT.modules.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UniqueT.modules.auth.model.Role;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
}
