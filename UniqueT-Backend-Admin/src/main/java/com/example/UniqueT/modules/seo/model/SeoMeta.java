package com.example.UniqueT.modules.seo.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "seo_meta")
@Getter @Setter
public class SeoMeta extends BaseEntity {

    private String entityType;
    private Long entityId;

    private String metaTitle;

    @Column(length = 1000)
    private String metaDesc;

    private String slug;

    private String bgImage;

    @Column(columnDefinition = "TEXT")
    private String bgImage64;
}
