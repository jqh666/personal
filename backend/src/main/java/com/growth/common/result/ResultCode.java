package com.growth.common.result;

import lombok.Getter;

@Getter
public enum ResultCode {

    SUCCESS(200, "操作成功"),
    CREATED(201, "创建成功"),
    BAD_REQUEST(400, "请求参数错误"),
    UNAUTHORIZED(401, "未授权，请登录"),
    FORBIDDEN(403, "无权限访问"),
    NOT_FOUND(404, "资源不存在"),
    VALIDATION_ERROR(422, "参数校验失败"),
    SERVER_ERROR(500, "服务器内部错误"),

    USER_EXISTS(1001, "用户名或邮箱已存在"),
    USER_NOT_FOUND(1002, "用户不存在"),
    PASSWORD_ERROR(1003, "密码错误"),
    LOGIN_EXPIRED(1004, "登录已过期，请重新登录"),
    TOKEN_INVALID(1005, "无效的令牌"),

    DIARY_NOT_FOUND(2001, "日记不存在"),
    BLOG_NOT_FOUND(3001, "博客不存在"),
    SLUG_EXISTS(3002, "博客 Slug 已存在"),
    TIMELINE_EVENT_NOT_FOUND(4001, "时间线事件不存在");

    private final int code;
    private final String message;

    ResultCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
}
