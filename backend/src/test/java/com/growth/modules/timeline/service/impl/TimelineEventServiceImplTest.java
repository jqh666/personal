package com.growth.modules.timeline.service.impl;

import com.growth.common.exception.BusinessException;
import com.growth.modules.timeline.dto.TimelineEventDto;
import com.growth.modules.timeline.dto.TimelineEventVO;
import com.growth.modules.timeline.entity.TimelineEvent;
import com.growth.modules.timeline.mapper.TimelineEventMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TimelineEventServiceImplTest {

    @Mock
    private TimelineEventMapper timelineEventMapper;

    private TimelineEventServiceImpl timelineEventService;

    @BeforeEach
    void setUp() {
        timelineEventService = new TimelineEventServiceImpl(timelineEventMapper);
    }

    @Test
    void create_shouldSucceed() {
        when(timelineEventMapper.insert(any())).thenReturn(1);

        TimelineEventDto dto = new TimelineEventDto();
        dto.setTitle("Learned Spring Boot");
        dto.setEventDate(LocalDate.now());
        dto.setEventType("LEARNING");
        dto.setImportance(5);

        TimelineEventVO result = timelineEventService.create(1L, dto);
        assertNotNull(result);
        assertEquals("Learned Spring Boot", result.getTitle());
        assertEquals("LEARNING", result.getEventType());
    }

    @Test
    void getById_shouldThrowWhenNotOwned() {
        TimelineEvent event = new TimelineEvent();
        event.setId(1L);
        event.setUserId(2L);

        when(timelineEventMapper.selectById(anyLong())).thenReturn(event);
        assertThrows(BusinessException.class, () -> timelineEventService.getById(1L, 1L));
    }

    @Test
    void delete_shouldSucceedWhenOwned() {
        TimelineEvent event = new TimelineEvent();
        event.setId(1L);
        event.setUserId(1L);

        when(timelineEventMapper.selectById(anyLong())).thenReturn(event);
        timelineEventService.delete(1L, 1L);
        verify(timelineEventMapper).deleteById(1L);
    }

    @Test
    void getTimeline_shouldReturnOrderedList() {
        when(timelineEventMapper.selectList(any())).thenReturn(List.of());

        List<TimelineEventVO> result = timelineEventService.getTimeline(1L, null, null);
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void update_shouldThrowWhenNotFound() {
        when(timelineEventMapper.selectById(anyLong())).thenReturn(null);
        assertThrows(BusinessException.class,
                () -> timelineEventService.update(1L, 999L, new TimelineEventDto()));
    }
}
