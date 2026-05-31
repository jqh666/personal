package com.growth.modules.bazi.controller;

import com.growth.common.result.PageResult;
import com.growth.common.result.Result;
import com.growth.common.utils.BaziUtil;
import com.growth.modules.bazi.dto.BaziCalculateDto;
import com.growth.modules.bazi.dto.BaziVO;
import com.growth.modules.bazi.service.BaziService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;

@Tag(name = "八字命理")
@RestController
@RequestMapping("/bazi")
@RequiredArgsConstructor
public class BaziController {

    private final BaziService baziService;

    @Operation(summary = "计算八字排盘")
    @PostMapping("/calculate")
    public Result<BaziVO> calculate(@AuthenticationPrincipal Long userId,
                                    @Valid @RequestBody BaziCalculateDto dto) {
        return Result.created(baziService.calculate(userId, dto));
    }

    @Operation(summary = "排盘详情")
    @GetMapping("/charts/{id}")
    public Result<BaziVO> getChart(@AuthenticationPrincipal Long userId,
                                   @PathVariable Long id) {
        return Result.success(baziService.getById(userId, id));
    }

    @Operation(summary = "排盘列表")
    @GetMapping("/charts")
    public Result<PageResult<BaziVO>> listCharts(@AuthenticationPrincipal Long userId,
                                                  @RequestParam(defaultValue = "1") int page,
                                                  @RequestParam(defaultValue = "20") int size) {
        return Result.success(PageResult.of(baziService.list(userId, page, size)));
    }

    @Operation(summary = "删除排盘")
    @DeleteMapping("/charts/{id}")
    public Result<Void> deleteChart(@AuthenticationPrincipal Long userId,
                                    @PathVariable Long id) {
        baziService.delete(userId, id);
        return Result.success();
    }

    @Operation(summary = "今日运势（无排盘也可用）")
    @GetMapping("/daily-fortune")
    public Result<Map<String, Object>> dailyFortune(@AuthenticationPrincipal Long userId) {
        LocalDate today = LocalDate.now();
        int seed = today.getDayOfYear() + (userId != null ? userId.intValue() : 0);
        return Result.success(BaziUtil.dailyFortune(today, seed));
    }

    @Operation(summary = "每日签")
    @GetMapping("/daily-sign")
    public Result<Map<String, String>> dailySign(@AuthenticationPrincipal Long userId) {
        String json = BaziUtil.dailySign(LocalDate.now());
        String emoji = json.split("\"emoji\":\"")[1].split("\"")[0];
        String title = json.split("\"title\":\"")[1].split("\"")[0];
        String content = json.split("\"content\":\"")[1].split("\"")[0];
        return Result.success(Map.of("emoji", emoji, "title", title, "content", content));
    }
}
