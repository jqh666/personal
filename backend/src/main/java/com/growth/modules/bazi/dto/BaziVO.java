package com.growth.modules.bazi.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;

@Data
public class BaziVO {
    private Long id;
    private String name;
    private LocalDate birthDate;
    private Integer birthHour;
    private Integer gender;
    private String yearPillar;
    private String monthPillar;
    private String dayPillar;
    private String hourPillar;
    private String yearAnimal;
    private Map<String, Integer> fiveElements;
    private String missingElement;
    private Integer luckScore;
    private String description;
    private LocalDateTime createTime;
}
