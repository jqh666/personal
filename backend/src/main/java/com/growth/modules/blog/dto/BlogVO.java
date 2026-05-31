package com.growth.modules.blog.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class BlogVO {

    private Long id;
    private String title;
    private String slug;
    private String summary;
    private String coverImage;
    private Integer isPublic;
    private Integer viewCount;
    private String tags;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
