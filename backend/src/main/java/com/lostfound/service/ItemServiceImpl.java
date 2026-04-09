package com.lostfound.service;

import com.lostfound.exception.ItemNotFoundException;
import com.lostfound.model.Item;
import com.lostfound.model.ItemRequest;
import com.lostfound.model.ItemStatus;
import com.lostfound.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ItemServiceImpl implements ItemService {

    private final ItemRepository itemRepository;

    @Override
    public List<Item> getAllItems() {
        log.info("Fetching all items");
        return itemRepository.findAll();
    }

    @Override
    public List<Item> searchItems(String keyword, ItemStatus status) {
        log.info("Searching items with keyword='{}' and status='{}'", keyword, status);

        boolean hasKeyword = keyword != null && !keyword.isBlank();
        boolean hasStatus = status != null;

        if (hasKeyword && hasStatus) {
            return itemRepository.searchByKeywordAndStatus(keyword.trim(), status);
        } else if (hasKeyword) {
            return itemRepository.searchByKeyword(keyword.trim());
        } else if (hasStatus) {
            return itemRepository.findByStatus(status);
        } else {
            return itemRepository.findAll();
        }
    }

    @Override
    public Item getItemById(String id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Item not found with id: " + id));
    }

    @Override
    public Item createItem(ItemRequest request) {
        log.info("Creating new item: {}", request.getTitle());
        Item item = Item.builder()
                .name(request.getName())
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .location(request.getLocation())
                .status(request.getStatus())
                .contact(request.getContact())
                .imageData(request.getImageData())
                .build();
        return itemRepository.save(item);
    }

    @Override
    public Item updateItem(String id, ItemRequest request) {
        log.info("Updating item with id: {}", id);
        Item existing = getItemById(id);
        existing.setName(request.getName());
        existing.setTitle(request.getTitle());
        existing.setDescription(request.getDescription());
        existing.setCategory(request.getCategory());
        existing.setLocation(request.getLocation());
        existing.setStatus(request.getStatus());
        existing.setContact(request.getContact());
        if (request.getImageData() != null) {
            existing.setImageData(request.getImageData());
        }
        return itemRepository.save(existing);
    }

    @Override
    public void deleteItem(String id) {
        log.info("Deleting item with id: {}", id);
        if (!itemRepository.existsById(id)) {
            throw new ItemNotFoundException("Item not found with id: " + id);
        }
        itemRepository.deleteById(id);
    }
}
