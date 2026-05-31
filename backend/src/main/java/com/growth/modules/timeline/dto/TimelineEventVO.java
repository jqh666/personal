package com.growth.modules.timeline.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class TimelineEventVO {

    private Long id;
    private LocalDate eventDate;
    private String title;
    private String description;
    private String eventType;
    private String images;
    private Integer importance;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
