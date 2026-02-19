package com.example.backend.dtos;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;

@Data
@Getter
@Setter
public class ErrorDto implements Serializable {

    private static final long serialVersionUID = 1L;

    private String name;
    private String value;

    public ErrorDto() {

    }
}
