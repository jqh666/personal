package com.growth.modules.timeline.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TimelineEventDto {

    @NotNull(message = "事件日期不能为空")
    private LocalDate eventDate;

    @NotBlank(message = "事件标题不能为空")
    private String title;

    private String description;

    private String eventType;

    private String images;

    private Integer importance;
}
