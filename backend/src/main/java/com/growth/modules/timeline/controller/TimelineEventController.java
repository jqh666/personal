package com.growth.modules.timeline.controller;

import com.growth.common.result.PageResult;
import com.growth.common.result.Result;
import com.growth.modules.timeline.dto.TimelineEventDto;
import com.growth.modules.timeline.dto.TimelineEventVO;
import com.growth.modules.timeline.dto.TimelineQueryDto;
import com.growth.modules.timeline.service.TimelineEventService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@Tag(name = "成长时间线")
@RestController
@RequestMapping("/timeline")
@RequiredArgsConstructor
public class TimelineEventController {

    private final TimelineEventService timelineEventService;

    @Operation(summary = "创建时间线事件")
    @PostMapping("/events")
    public Result<TimelineEventVO> create(@AuthenticationPrincipal Long userId,
                                          @Valid @RequestBody TimelineEventDto dto) {
        return Result.created(timelineEventService.create(userId, dto));
    }

    @Operation(summary = "更新时间线事件")
    @PutMapping("/events/{id}")
    public Result<TimelineEventVO> update(@AuthenticationPrincipal Long userId,
                                          @PathVariable Long id,
                                          @Valid @RequestBody TimelineEventDto dto) {
        return Result.success(timelineEventService.update(userId, id, dto));
    }

    @Operation(summary = "删除时间线事件")
    @DeleteMapping("/events/{id}")
    public Result<Void> delete(@AuthenticationPrincipal Long userId,
                               @PathVariable Long id) {
        timelineEventService.delete(userId, id);
        return Result.success();
    }

    @Operation(summary = "获取事件详情")
    @GetMapping("/events/{id}")
    public Result<TimelineEventVO> getById(@AuthenticationPrincipal Long userId,
                                           @PathVariable Long id) {
        return Result.success(timelineEventService.getById(userId, id));
    }

    @Operation(summary = "事件列表（分页筛选）")
    @GetMapping("/events")
    public Result<PageResult<TimelineEventVO>> list(@AuthenticationPrincipal Long userId,
                                                    TimelineQueryDto query) {
        return Result.success(PageResult.of(timelineEventService.list(userId, query)));
    }

    @Operation(summary = "获取完整时间线")
    @GetMapping
    public Result<List<TimelineEventVO>> getTimeline(@AuthenticationPrincipal Long userId,
                                                     @RequestParam(required = false) LocalDate startDate,
                                                     @RequestParam(required = false) LocalDate endDate) {
        return Result.success(timelineEventService.getTimeline(userId, startDate, endDate));
    }
}
