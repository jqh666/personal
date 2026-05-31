package com.growth.modules.timeline.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("timeline_event")
public class TimelineEvent {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    private LocalDate eventDate;

    private String title;

    private String description;

    private String eventType;

    private String images;

    private Integer importance;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    @TableLogic
    private Integer deleted;
}
