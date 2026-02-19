package com.example.backend.responses;

import lombok.Builder;
import lombok.Value;

import java.math.BigDecimal;

@Value
@Builder
public class ProductResponse {
    Long id;
    String name;
    String description;
    BigDecimal price;
}
