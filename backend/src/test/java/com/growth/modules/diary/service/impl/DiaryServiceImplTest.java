package com.growth.modules.diary.service.impl;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.common.exception.BusinessException;
import com.growth.modules.diary.dto.DiaryDto;
import com.growth.modules.diary.dto.DiaryQueryDto;
import com.growth.modules.diary.dto.DiaryVO;
import com.growth.modules.diary.entity.Diary;
import com.growth.modules.diary.mapper.DiaryMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DiaryServiceImplTest {

    @Mock
    private DiaryMapper diaryMapper;

    private DiaryServiceImpl diaryService;

    @BeforeEach
    void setUp() {
        diaryService = new DiaryServiceImpl(diaryMapper);
    }

    @Test
    void create_shouldSucceed() {
        when(diaryMapper.insert(any())).thenReturn(1);

        DiaryDto dto = new DiaryDto();
        dto.setTitle("Test Diary");
        dto.setContent("Test content");
        dto.setDiaryDate(LocalDate.now());

        DiaryVO result = diaryService.create(1L, dto);
        assertNotNull(result);
        assertEquals("Test Diary", result.getTitle());
    }

    @Test
    void getById_shouldThrowWhenNotFound() {
        when(diaryMapper.selectById(anyLong())).thenReturn(null);
        assertThrows(BusinessException.class, () -> diaryService.getById(1L, 999L));
    }

    @Test
    void getById_shouldThrowWhenNotOwned() {
        Diary diary = new Diary();
        diary.setId(1L);
        diary.setUserId(2L);

        when(diaryMapper.selectById(anyLong())).thenReturn(diary);
        assertThrows(BusinessException.class, () -> diaryService.getById(1L, 1L));
    }

    @Test
    void delete_shouldSucceed() {
        Diary diary = new Diary();
        diary.setId(1L);
        diary.setUserId(1L);

        when(diaryMapper.selectById(anyLong())).thenReturn(diary);
        diaryService.delete(1L, 1L);
        verify(diaryMapper).deleteById(1L);
    }

    @Test
    void update_shouldThrowWhenNotOwned() {
        Diary diary = new Diary();
        diary.setId(1L);
        diary.setUserId(2L);

        when(diaryMapper.selectById(anyLong())).thenReturn(diary);
        DiaryDto dto = new DiaryDto();
        assertThrows(BusinessException.class, () -> diaryService.update(1L, 1L, dto));
    }
}
