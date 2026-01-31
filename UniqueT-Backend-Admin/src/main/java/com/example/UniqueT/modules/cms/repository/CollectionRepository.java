package com.example.UniqueT.modules.cms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UniqueT.modules.cms.model.Collection;

@Repository
public interface CollectionRepository extends JpaRepository<Collection, Long> {
}
