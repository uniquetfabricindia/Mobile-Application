package com.example.UniqueT.modules.notification.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Getter @Setter
public class Notification extends BaseEntity {

    private String title;

    @Column(columnDefinition = "TEXT")
    private String message;

    private String target;

    private LocalDateTime sentAt;
}
