package com.example.UniqueT.modules.seo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UniqueT.modules.seo.model.SeoMeta;

@Repository
public interface SeoMetaRepository extends JpaRepository<SeoMeta, Long> {
}
