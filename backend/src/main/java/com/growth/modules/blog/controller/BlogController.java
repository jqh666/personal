package com.growth.modules.blog.controller;

import com.growth.common.result.PageResult;
import com.growth.common.result.Result;
import com.growth.modules.blog.dto.BlogDto;
import com.growth.modules.blog.dto.BlogDetailVO;
import com.growth.modules.blog.dto.BlogVO;
import com.growth.modules.blog.service.BlogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Tag(name = "博客管理")
@RestController
@RequiredArgsConstructor
public class BlogController {

    private final BlogService blogService;

    @Operation(summary = "创建博客")
    @PostMapping("/blogs")
    public Result<BlogVO> create(@AuthenticationPrincipal Long userId,
                                 @Valid @RequestBody BlogDto dto) {
        return Result.created(blogService.create(userId, dto));
    }

    @Operation(summary = "更新博客")
    @PutMapping("/blogs/{id}")
    public Result<BlogVO> update(@AuthenticationPrincipal Long userId,
                                 @PathVariable Long id,
                                 @Valid @RequestBody BlogDto dto) {
        return Result.success(blogService.update(userId, id, dto));
    }

    @Operation(summary = "删除博客")
    @DeleteMapping("/blogs/{id}")
    public Result<Void> delete(@AuthenticationPrincipal Long userId,
                               @PathVariable Long id) {
        blogService.delete(userId, id);
        return Result.success();
    }

    @Operation(summary = "获取博客详情")
    @GetMapping("/blogs/{id}")
    public Result<BlogDetailVO> getById(@AuthenticationPrincipal Long userId,
                                        @PathVariable Long id) {
        return Result.success(blogService.getById(userId, id));
    }

    @Operation(summary = "我的博客列表")
    @GetMapping("/blogs/my")
    public Result<PageResult<BlogVO>> listMyBlogs(@AuthenticationPrincipal Long userId,
                                                  @RequestParam(defaultValue = "1") int page,
                                                  @RequestParam(defaultValue = "20") int size) {
        return Result.success(PageResult.of(blogService.listMyBlogs(userId, page, size)));
    }

    @Operation(summary = "公开博客列表")
    @GetMapping("/public/blogs")
    public Result<PageResult<BlogVO>> listPublicBlogs(@RequestParam(defaultValue = "1") int page,
                                                      @RequestParam(defaultValue = "20") int size) {
        return Result.success(PageResult.of(blogService.listPublicBlogs(page, size)));
    }

    @Operation(summary = "通过 Slug 获取公开博客")
    @GetMapping("/public/blogs/{slug}")
    public Result<BlogDetailVO> getBySlug(@PathVariable String slug) {
        return Result.success(blogService.getBySlug(slug));
    }
}
