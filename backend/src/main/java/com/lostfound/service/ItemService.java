package com.lostfound.service;

import com.lostfound.model.Item;
import com.lostfound.model.ItemRequest;
import com.lostfound.model.ItemStatus;

import java.util.List;

public interface ItemService {
    List<Item> getAllItems();
    List<Item> searchItems(String keyword, ItemStatus status);
    Item getItemById(String id);
    Item createItem(ItemRequest request);
    Item updateItem(String id, ItemRequest request);
    void deleteItem(String id);
}
