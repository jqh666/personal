package com.growth.modules.timeline.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.modules.timeline.dto.TimelineEventDto;
import com.growth.modules.timeline.dto.TimelineEventVO;
import com.growth.modules.timeline.dto.TimelineQueryDto;

import java.time.LocalDate;
import java.util.List;

public interface TimelineEventService {

    TimelineEventVO create(Long userId, TimelineEventDto dto);

    TimelineEventVO update(Long userId, Long eventId, TimelineEventDto dto);

    void delete(Long userId, Long eventId);

    TimelineEventVO getById(Long userId, Long eventId);

    IPage<TimelineEventVO> list(Long userId, TimelineQueryDto query);

    List<TimelineEventVO> getTimeline(Long userId, LocalDate startDate, LocalDate endDate);
}
