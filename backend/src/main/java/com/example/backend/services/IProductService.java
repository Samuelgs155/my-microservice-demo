package com.example.backend.services;

import com.example.backend.requests.ProductCreateRequest;
import com.example.backend.requests.ProductUpdateRequest;
import com.example.backend.responses.ProductResponse;

import java.util.List;

public interface IProductService {

    List<ProductResponse> findAll();

    ProductResponse findById(Long id);

    ProductResponse create(ProductCreateRequest req);

    ProductResponse update(Long id, ProductUpdateRequest req);

    void delete(Long id);
}
