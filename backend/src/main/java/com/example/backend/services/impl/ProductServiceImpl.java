package com.example.backend.services.impl;

import com.example.backend.entities.Product;
import com.example.backend.repositories.ProductRepository;
import com.example.backend.requests.ProductCreateRequest;
import com.example.backend.requests.ProductUpdateRequest;
import com.example.backend.responses.ProductResponse;
import com.example.backend.services.IProductService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements IProductService {

    private final ProductRepository repo;

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> findAll() {
        return repo.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        Product p = repo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found: " + id));

        return toResponse(p);
    }

    @Override
    @Transactional
    public ProductResponse create(ProductCreateRequest req) {

        if (repo.existsByNameIgnoreCase(req.getName())) {
            throw new IllegalArgumentException("Product name already exists");
        }

        Product p = Product.builder()
                .name(req.getName())
                .description(req.getDescription())
                .price(req.getPrice())
                .build();

        return toResponse(repo.save(p));
    }

    @Override
    @Transactional
    public ProductResponse update(Long id, ProductUpdateRequest req) {

        Product p = repo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found: " + id));

        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());

        return toResponse(repo.save(p));
    }

    @Override
    @Transactional
    public void delete(Long id) {

        if (!repo.existsById(id)) {
            throw new EntityNotFoundException("Product not found: " + id);
        }

        repo.deleteById(id);
    }

    private ProductResponse toResponse(Product p) {

        return ProductResponse.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .price(p.getPrice())
                .build();
    }

}
