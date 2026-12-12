
package com.truckplan.document.dto;

import org.springframework.core.io.Resource;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DocumentFile {

    private Resource resource;

    private String fileName;

    private String contentType;
}
