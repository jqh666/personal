package com.growth.modules.bazi.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("bazi_chart")
public class BaziChart {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private String name;
    private LocalDate birthDate;
    private Integer birthHour;
    private Integer gender;
    private Integer calendarType;
    private String yearPillar;
    private String monthPillar;
    private String dayPillar;
    private String hourPillar;
    private String yearAnimal;
    private String fiveElements;
    private String missingElement;
    private Integer luckScore;
    private String description;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;
    @TableLogic
    private Integer deleted;
}
