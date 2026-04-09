package com.lostfound.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Item {

    @Id
    private String id;

    private String name;
    private String title;
    private String description;
    private String category;
    private String location;
    private ItemStatus status;
    private String contact;
    private String imageData; // Base64 encoded image

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
