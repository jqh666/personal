package com.growth.modules.diary.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class DiaryDto {

    @NotBlank(message = "日记标题不能为空")
    private String title;

    private String content;

    @NotNull(message = "日记日期不能为空")
    private LocalDate diaryDate;

    private String mood;

    private String tags;
}
