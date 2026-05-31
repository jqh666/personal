package com.growth.modules.diary.controller;

import com.growth.common.result.PageResult;
import com.growth.common.result.Result;
import com.growth.modules.diary.dto.DiaryDto;
import com.growth.modules.diary.dto.DiaryQueryDto;
import com.growth.modules.diary.dto.DiaryVO;
import com.growth.modules.diary.service.DiaryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Tag(name = "日记管理")
@RestController
@RequestMapping("/diaries")
@RequiredArgsConstructor
public class DiaryController {

    private final DiaryService diaryService;

    @Operation(summary = "创建日记")
    @PostMapping
    public Result<DiaryVO> create(@AuthenticationPrincipal Long userId,
                                  @Valid @RequestBody DiaryDto dto) {
        return Result.created(diaryService.create(userId, dto));
    }

    @Operation(summary = "更新日记")
    @PutMapping("/{id}")
    public Result<DiaryVO> update(@AuthenticationPrincipal Long userId,
                                  @PathVariable Long id,
                                  @Valid @RequestBody DiaryDto dto) {
        return Result.success(diaryService.update(userId, id, dto));
    }

    @Operation(summary = "删除日记")
    @DeleteMapping("/{id}")
    public Result<Void> delete(@AuthenticationPrincipal Long userId,
                               @PathVariable Long id) {
        diaryService.delete(userId, id);
        return Result.success();
    }

    @Operation(summary = "获取日记详情")
    @GetMapping("/{id}")
    public Result<DiaryVO> getById(@AuthenticationPrincipal Long userId,
                                   @PathVariable Long id) {
        return Result.success(diaryService.getById(userId, id));
    }

    @Operation(summary = "日记列表（分页筛选）")
    @GetMapping
    public Result<PageResult<DiaryVO>> list(@AuthenticationPrincipal Long userId,
                                            DiaryQueryDto query) {
        return Result.success(PageResult.of(diaryService.list(userId, query)));
    }

    @Operation(summary = "按日期查询日记")
    @GetMapping("/by-date")
    public Result<DiaryVO> getByDate(@AuthenticationPrincipal Long userId,
                                     @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date) {
        return Result.success(diaryService.getByDate(userId, date));
    }
}
