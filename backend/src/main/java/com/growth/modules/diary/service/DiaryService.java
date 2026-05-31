package com.growth.modules.diary.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.modules.diary.dto.DiaryDto;
import com.growth.modules.diary.dto.DiaryQueryDto;
import com.growth.modules.diary.dto.DiaryVO;

import java.time.LocalDate;

public interface DiaryService {

    DiaryVO create(Long userId, DiaryDto dto);

    DiaryVO update(Long userId, Long diaryId, DiaryDto dto);

    void delete(Long userId, Long diaryId);

    DiaryVO getById(Long userId, Long diaryId);

    IPage<DiaryVO> list(Long userId, DiaryQueryDto query);

    DiaryVO getByDate(Long userId, LocalDate date);
}
