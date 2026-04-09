package com.lostfound.controller;

import com.lostfound.model.Item;
import com.lostfound.model.ItemRequest;
import com.lostfound.model.ItemStatus;
import com.lostfound.service.ItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.Base64;
import java.util.List;

@RestController
@RequestMapping("/api/items")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"})
public class ItemController {

    private final ItemService itemService;

    @GetMapping
    public ResponseEntity<List<Item>> getAllItems(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) ItemStatus status
    ) {
        boolean hasFilters = (keyword != null && !keyword.isBlank()) || status != null;
        List<Item> items = hasFilters
                ? itemService.searchItems(keyword, status)
                : itemService.getAllItems();
        return ResponseEntity.ok(items);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Item> getItemById(@PathVariable String id) {
        return ResponseEntity.ok(itemService.getItemById(id));
    }

    @PostMapping
    public ResponseEntity<Item> createItem(@Valid @RequestBody ItemRequest request) {
        Item created = itemService.createItem(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/upload")
    public ResponseEntity<Item> createItemWithImage(
            @RequestParam String name,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String category,
            @RequestParam String location,
            @RequestParam String status,
            @RequestParam String contact,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {
        ItemRequest request = new ItemRequest();
        request.setName(name);
        request.setTitle(title);
        request.setDescription(description);
        request.setCategory(category);
        request.setLocation(location);
        request.setStatus(ItemStatus.valueOf(status));
        request.setContact(contact);

        if (image != null && !image.isEmpty()) {
            String base64Image = Base64.getEncoder().encodeToString(image.getBytes());
            request.setImageData("data:" + image.getContentType() + ";base64," + base64Image);
        }

        Item created = itemService.createItem(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Item> updateItem(
            @PathVariable String id,
            @Valid @RequestBody ItemRequest request
    ) {
        return ResponseEntity.ok(itemService.updateItem(id, request));
    }

    @PutMapping("/{id}/upload")
    public ResponseEntity<Item> updateItemWithImage(
            @PathVariable String id,
            @RequestParam String name,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String category,
            @RequestParam String location,
            @RequestParam String status,
            @RequestParam String contact,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {
        ItemRequest request = new ItemRequest();
        request.setName(name);
        request.setTitle(title);
        request.setDescription(description);
        request.setCategory(category);
        request.setLocation(location);
        request.setStatus(ItemStatus.valueOf(status));
        request.setContact(contact);

        if (image != null && !image.isEmpty()) {
            String base64Image = Base64.getEncoder().encodeToString(image.getBytes());
            request.setImageData("data:" + image.getContentType() + ";base64," + base64Image);
        }

        return ResponseEntity.ok(itemService.updateItem(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable String id) {
        itemService.deleteItem(id);
        return ResponseEntity.noContent().build();
    }
}
