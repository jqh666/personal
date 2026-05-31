package com.growth.modules.bazi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

@Data
public class BaziCalculateDto {
    @NotBlank(message = "姓名不能为空")
    private String name;
    @NotNull(message = "出生日期不能为空")
    private LocalDate birthDate;
    private Integer birthHour;
    private Integer gender;
    private Integer calendarType;
}
