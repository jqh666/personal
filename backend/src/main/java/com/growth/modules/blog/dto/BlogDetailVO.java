package com.growth.modules.blog.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class BlogDetailVO {

    private Long id;
    private String title;
    private String slug;
    private String content;
    private String summary;
    private String coverImage;
    private Integer isPublic;
    private Integer viewCount;
    private String tags;
    private String authorName;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
