package com.growth.modules.auth;

import com.growth.common.result.Result;
import com.growth.common.utils.CaptchaUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Tag(name = "验证码")
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class CaptchaController {

    private final RedisTemplate<String, Object> redisTemplate;

    @Operation(summary = "获取图形验证码")
    @GetMapping("/captcha")
    public Result<Map<String, String>> getCaptcha() {
        String key = UUID.randomUUID().toString();
        String code = CaptchaUtil.generateCode();
        String base64 = CaptchaUtil.toBase64(code);

        redisTemplate.opsForValue().set("captcha:" + key, code, 5, TimeUnit.MINUTES);

        return Result.success(Map.of("key", key, "image", base64));
    }
}
