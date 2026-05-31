package com.growth.modules.blog.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.modules.blog.dto.BlogDto;
import com.growth.modules.blog.dto.BlogDetailVO;
import com.growth.modules.blog.dto.BlogVO;

public interface BlogService {

    BlogVO create(Long userId, BlogDto dto);

    BlogVO update(Long userId, Long blogId, BlogDto dto);

    void delete(Long userId, Long blogId);

    BlogDetailVO getById(Long userId, Long blogId);

    BlogDetailVO getBySlug(String slug);

    IPage<BlogVO> listMyBlogs(Long userId, int page, int size);

    IPage<BlogVO> listPublicBlogs(int page, int size);
}
