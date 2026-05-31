package com.growth.modules.blog.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BlogDto {

    @NotBlank(message = "博客标题不能为空")
    private String title;

    private String slug;

    private String content;

    private String summary;

    private String coverImage;

    private Integer isPublic;

    private String tags;
}
