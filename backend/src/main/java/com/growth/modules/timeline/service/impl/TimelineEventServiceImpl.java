package com.growth.modules.timeline.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.growth.common.exception.BusinessException;
import com.growth.common.result.ResultCode;
import com.growth.modules.timeline.dto.TimelineEventDto;
import com.growth.modules.timeline.dto.TimelineEventVO;
import com.growth.modules.timeline.dto.TimelineQueryDto;
import com.growth.modules.timeline.entity.TimelineEvent;
import com.growth.modules.timeline.mapper.TimelineEventMapper;
import com.growth.modules.timeline.service.TimelineEventService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TimelineEventServiceImpl implements TimelineEventService {

    private final TimelineEventMapper timelineEventMapper;

    @Override
    public TimelineEventVO create(Long userId, TimelineEventDto dto) {
        TimelineEvent event = new TimelineEvent();
        BeanUtils.copyProperties(dto, event);
        event.setUserId(userId);
        timelineEventMapper.insert(event);
        return toVO(event);
    }

    @Override
    public TimelineEventVO update(Long userId, Long eventId, TimelineEventDto dto) {
        TimelineEvent event = timelineEventMapper.selectById(eventId);
        if (event == null || !event.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.TIMELINE_EVENT_NOT_FOUND);
        }
        BeanUtils.copyProperties(dto, event);
        timelineEventMapper.updateById(event);
        return toVO(event);
    }

    @Override
    public void delete(Long userId, Long eventId) {
        TimelineEvent event = timelineEventMapper.selectById(eventId);
        if (event == null || !event.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.TIMELINE_EVENT_NOT_FOUND);
        }
        timelineEventMapper.deleteById(eventId);
    }

    @Override
    public TimelineEventVO getById(Long userId, Long eventId) {
        TimelineEvent event = timelineEventMapper.selectById(eventId);
        if (event == null || !event.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.TIMELINE_EVENT_NOT_FOUND);
        }
        return toVO(event);
    }

    @Override
    public IPage<TimelineEventVO> list(Long userId, TimelineQueryDto query) {
        LambdaQueryWrapper<TimelineEvent> wrapper = new LambdaQueryWrapper<TimelineEvent>()
                .eq(TimelineEvent::getUserId, userId);

        if (query.getStartDate() != null) {
            wrapper.ge(TimelineEvent::getEventDate, query.getStartDate());
        }
        if (query.getEndDate() != null) {
            wrapper.le(TimelineEvent::getEventDate, query.getEndDate());
        }
        if (query.getEventType() != null && !query.getEventType().isEmpty()) {
            wrapper.eq(TimelineEvent::getEventType, query.getEventType());
        }
        if (query.getImportance() != null) {
            wrapper.ge(TimelineEvent::getImportance, query.getImportance());
        }

        wrapper.orderByDesc(TimelineEvent::getEventDate);

        Page<TimelineEvent> page = new Page<>(query.getPage(), query.getSize());
        return timelineEventMapper.selectPage(page, wrapper).convert(this::toVO);
    }

    @Override
    public List<TimelineEventVO> getTimeline(Long userId, LocalDate startDate, LocalDate endDate) {
        LambdaQueryWrapper<TimelineEvent> wrapper = new LambdaQueryWrapper<TimelineEvent>()
                .eq(TimelineEvent::getUserId, userId)
                .orderByDesc(TimelineEvent::getEventDate);

        if (startDate != null) {
            wrapper.ge(TimelineEvent::getEventDate, startDate);
        }
        if (endDate != null) {
            wrapper.le(TimelineEvent::getEventDate, endDate);
        }

        return timelineEventMapper.selectList(wrapper)
                .stream()
                .map(this::toVO)
                .collect(Collectors.toList());
    }

    private TimelineEventVO toVO(TimelineEvent event) {
        TimelineEventVO vo = new TimelineEventVO();
        BeanUtils.copyProperties(event, vo);
        return vo;
    }
}
