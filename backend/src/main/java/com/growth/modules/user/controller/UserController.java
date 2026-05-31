package com.growth.modules.user.controller;

import com.growth.common.result.Result;
import com.growth.modules.user.dto.*;
import com.growth.modules.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Tag(name = "用户认证", description = "注册、登录、用户信息管理")
@RestController
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @Operation(summary = "用户注册")
    @PostMapping("/auth/register")
    public Result<UserVO> register(@Valid @RequestBody RegisterDto dto) {
        return Result.created(userService.register(dto));
    }

    @Operation(summary = "用户登录")
    @PostMapping("/auth/login")
    public Result<LoginVO> login(@Valid @RequestBody LoginDto dto) {
        return Result.success(userService.login(dto));
    }

    @Operation(summary = "获取当前用户信息")
    @GetMapping("/user/me")
    public Result<UserVO> getCurrentUser(@AuthenticationPrincipal Long userId) {
        return Result.success(userService.getCurrentUser(userId));
    }

    @Operation(summary = "更新个人信息")
    @PutMapping("/user/me")
    public Result<UserVO> updateUser(@AuthenticationPrincipal Long userId,
                                     @Valid @RequestBody UpdateUserDto dto) {
        return Result.success(userService.updateUser(userId, dto));
    }

    @Operation(summary = "修改密码")
    @PutMapping("/user/me/password")
    public Result<Void> changePassword(@AuthenticationPrincipal Long userId,
                                       @Valid @RequestBody PasswordDto dto) {
        userService.changePassword(userId, dto);
        return Result.success();
    }
}
