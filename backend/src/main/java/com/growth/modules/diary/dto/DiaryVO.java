package com.growth.modules.diary.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class DiaryVO {

    private Long id;
    private String title;
    private String content;
    private LocalDate diaryDate;
    private String mood;
    private String tags;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
