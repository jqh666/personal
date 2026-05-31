package com.growth.modules.dashboard;

import com.growth.common.result.Result;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@Tag(name = "仪表盘")
@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final JdbcTemplate jdbcTemplate;

    @Operation(summary = "获取仪表盘统计数据")
    @GetMapping("/stats")
    public Result<Map<String, Object>> getStats(@AuthenticationPrincipal Long userId) {
        Integer diaryCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM diary WHERE user_id = ? AND deleted = 0", Integer.class, userId);
        Integer blogCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM blog WHERE user_id = ? AND deleted = 0", Integer.class, userId);
        Integer publicBlogCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM blog WHERE user_id = ? AND is_public = 1 AND deleted = 0", Integer.class, userId);
        Integer timelineCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM timeline_event WHERE user_id = ? AND deleted = 0", Integer.class, userId);
        Integer aiCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM ai_conversation WHERE user_id = ? AND deleted = 0", Integer.class, userId);

        return Result.success(Map.of(
                "diaryCount", diaryCount,
                "blogCount", blogCount,
                "publicBlogCount", publicBlogCount,
                "timelineCount", timelineCount,
                "aiCount", aiCount
        ));
    }
}
