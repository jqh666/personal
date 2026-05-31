package com.growth.modules.blog.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.growth.common.exception.BusinessException;
import com.growth.common.result.ResultCode;
import com.growth.modules.blog.dto.BlogDto;
import com.growth.modules.blog.dto.BlogDetailVO;
import com.growth.modules.blog.dto.BlogVO;
import com.growth.modules.blog.entity.Blog;
import com.growth.modules.blog.mapper.BlogMapper;
import com.growth.modules.blog.service.BlogService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.text.Normalizer;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class BlogServiceImpl implements BlogService {

    private final BlogMapper blogMapper;

    @Override
    public BlogVO create(Long userId, BlogDto dto) {
        String slug = resolveSlug(dto.getTitle(), dto.getSlug());

        Blog blog = new Blog();
        BeanUtils.copyProperties(dto, blog);
        blog.setUserId(userId);
        blog.setSlug(slug);
        blog.setViewCount(0);
        blogMapper.insert(blog);
        return toVO(blog);
    }

    @Override
    public BlogVO update(Long userId, Long blogId, BlogDto dto) {
        Blog blog = blogMapper.selectById(blogId);
        if (blog == null || !blog.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.BLOG_NOT_FOUND);
        }

        if (dto.getSlug() != null && !dto.getSlug().equals(blog.getSlug())) {
            String newSlug = resolveSlug(dto.getTitle(), dto.getSlug());
            blog.setSlug(newSlug);
        }

        BeanUtils.copyProperties(dto, blog);
        blogMapper.updateById(blog);
        return toVO(blog);
    }

    @Override
    public void delete(Long userId, Long blogId) {
        Blog blog = blogMapper.selectById(blogId);
        if (blog == null || !blog.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.BLOG_NOT_FOUND);
        }
        blogMapper.deleteById(blogId);
    }

    @Override
    public BlogDetailVO getById(Long userId, Long blogId) {
        Blog blog = blogMapper.selectById(blogId);
        if (blog == null || !blog.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.BLOG_NOT_FOUND);
        }
        return toDetailVO(blog);
    }

    @Override
    public BlogDetailVO getBySlug(String slug) {
        Blog blog = blogMapper.selectOne(
                new LambdaQueryWrapper<Blog>()
                        .eq(Blog::getSlug, slug)
                        .eq(Blog::getIsPublic, 1)
        );
        if (blog == null) {
            throw new BusinessException(ResultCode.BLOG_NOT_FOUND);
        }
        blog.setViewCount(blog.getViewCount() + 1);
        blogMapper.updateById(blog);
        return toDetailVO(blog);
    }

    @Override
    public IPage<BlogVO> listMyBlogs(Long userId, int page, int size) {
        Page<Blog> pageParam = new Page<>(page, size);
        LambdaQueryWrapper<Blog> wrapper = new LambdaQueryWrapper<Blog>()
                .eq(Blog::getUserId, userId)
                .orderByDesc(Blog::getCreateTime);
        return blogMapper.selectPage(pageParam, wrapper).convert(this::toVO);
    }

    @Override
    public IPage<BlogVO> listPublicBlogs(int page, int size) {
        Page<Blog> pageParam = new Page<>(page, size);
        LambdaQueryWrapper<Blog> wrapper = new LambdaQueryWrapper<Blog>()
                .eq(Blog::getIsPublic, 1)
                .orderByDesc(Blog::getCreateTime);
        return blogMapper.selectPage(pageParam, wrapper).convert(this::toVO);
    }

    private String resolveSlug(String title, String providedSlug) {
        String base = providedSlug != null && !providedSlug.isBlank()
                ? providedSlug
                : toSlug(title);
        String slug = base;
        int suffix = 1;
        while (blogMapper.selectCountBySlug(slug) > 0) {
            slug = base + "-" + suffix++;
        }
        return slug;
    }

    private String toSlug(String title) {
        String normalized = Normalizer.normalize(title, Normalizer.Form.NFD)
                .replaceAll("[\\p{InCombiningDiacriticalMarks}]", "");
        return normalized.toLowerCase(Locale.ENGLISH)
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("[\\s_]+", "-")
                .replaceAll("^-+|-+$", "");
    }

    private BlogVO toVO(Blog blog) {
        BlogVO vo = new BlogVO();
        BeanUtils.copyProperties(blog, vo);
        return vo;
    }

    private BlogDetailVO toDetailVO(Blog blog) {
        BlogDetailVO vo = new BlogDetailVO();
        BeanUtils.copyProperties(blog, vo);
        return vo;
    }
}
