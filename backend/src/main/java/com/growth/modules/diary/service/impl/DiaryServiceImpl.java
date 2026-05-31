package com.growth.modules.diary.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.growth.common.exception.BusinessException;
import com.growth.common.result.ResultCode;
import com.growth.modules.diary.dto.DiaryDto;
import com.growth.modules.diary.dto.DiaryQueryDto;
import com.growth.modules.diary.dto.DiaryVO;
import com.growth.modules.diary.entity.Diary;
import com.growth.modules.diary.mapper.DiaryMapper;
import com.growth.modules.diary.service.DiaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DiaryServiceImpl implements DiaryService {

    private final DiaryMapper diaryMapper;

    @Override
    public DiaryVO create(Long userId, DiaryDto dto) {
        Diary diary = new Diary();
        BeanUtils.copyProperties(dto, diary);
        diary.setUserId(userId);
        diaryMapper.insert(diary);
        return toVO(diary);
    }

    @Override
    public DiaryVO update(Long userId, Long diaryId, DiaryDto dto) {
        Diary diary = diaryMapper.selectById(diaryId);
        if (diary == null || !diary.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.DIARY_NOT_FOUND);
        }
        BeanUtils.copyProperties(dto, diary);
        diaryMapper.updateById(diary);
        return toVO(diary);
    }

    @Override
    public void delete(Long userId, Long diaryId) {
        Diary diary = diaryMapper.selectById(diaryId);
        if (diary == null || !diary.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.DIARY_NOT_FOUND);
        }
        diaryMapper.deleteById(diaryId);
    }

    @Override
    public DiaryVO getById(Long userId, Long diaryId) {
        Diary diary = diaryMapper.selectById(diaryId);
        if (diary == null || !diary.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.DIARY_NOT_FOUND);
        }
        return toVO(diary);
    }

    @Override
    public IPage<DiaryVO> list(Long userId, DiaryQueryDto query) {
        LambdaQueryWrapper<Diary> wrapper = new LambdaQueryWrapper<Diary>()
                .eq(Diary::getUserId, userId);

        if (query.getStartDate() != null) {
            wrapper.ge(Diary::getDiaryDate, query.getStartDate());
        }
        if (query.getEndDate() != null) {
            wrapper.le(Diary::getDiaryDate, query.getEndDate());
        }
        if (query.getMood() != null && !query.getMood().isEmpty()) {
            wrapper.eq(Diary::getMood, query.getMood());
        }

        wrapper.orderByDesc(Diary::getDiaryDate);

        Page<Diary> page = new Page<>(query.getPage(), query.getSize());
        IPage<Diary> result = diaryMapper.selectPage(page, wrapper);

        return result.convert(this::toVO);
    }

    @Override
    public DiaryVO getByDate(Long userId, LocalDate date) {
        Diary diary = diaryMapper.selectOne(
                new LambdaQueryWrapper<Diary>()
                        .eq(Diary::getUserId, userId)
                        .eq(Diary::getDiaryDate, date)
        );
        return diary != null ? toVO(diary) : null;
    }

    private DiaryVO toVO(Diary diary) {
        DiaryVO vo = new DiaryVO();
        BeanUtils.copyProperties(diary, vo);
        return vo;
    }
}
