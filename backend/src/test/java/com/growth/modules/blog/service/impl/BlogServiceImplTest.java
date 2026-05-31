package com.growth.modules.blog.service.impl;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.common.exception.BusinessException;
import com.growth.modules.blog.dto.BlogDto;
import com.growth.modules.blog.dto.BlogDetailVO;
import com.growth.modules.blog.dto.BlogVO;
import com.growth.modules.blog.entity.Blog;
import com.growth.modules.blog.mapper.BlogMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BlogServiceImplTest {

    @Mock
    private BlogMapper blogMapper;

    private BlogServiceImpl blogService;

    @BeforeEach
    void setUp() {
        blogService = new BlogServiceImpl(blogMapper);
    }

    @Test
    void create_shouldGenerateSlug() {
        when(blogMapper.selectCountBySlug(anyString())).thenReturn(0L);
        when(blogMapper.insert(any())).thenReturn(1);

        BlogDto dto = new BlogDto();
        dto.setTitle("Hello World Blog");

        BlogVO result = blogService.create(1L, dto);
        assertNotNull(result);
    }

    @Test
    void create_shouldAppendSuffixWhenSlugExists() {
        when(blogMapper.selectCountBySlug("hello-world-blog")).thenReturn(1L);
        when(blogMapper.selectCountBySlug("hello-world-blog-1")).thenReturn(0L);
        when(blogMapper.insert(any())).thenReturn(1);

        BlogDto dto = new BlogDto();
        dto.setTitle("Hello World Blog");

        blogService.create(1L, dto);
        verify(blogMapper).insert(argThat(blog -> "hello-world-blog-1".equals(blog.getSlug())));
    }

    @Test
    void getBySlug_shouldIncrementViewCount() {
        Blog blog = new Blog();
        blog.setId(1L);
        blog.setSlug("test-post");
        blog.setIsPublic(1);
        blog.setViewCount(5);

        when(blogMapper.selectOne(any())).thenReturn(blog);

        BlogDetailVO result = blogService.getBySlug("test-post");
        assertNotNull(result);
        verify(blogMapper).updateById(argThat(b -> b.getViewCount() == 6));
    }

    @Test
    void update_shouldThrowWhenNotOwned() {
        Blog blog = new Blog();
        blog.setId(1L);
        blog.setUserId(2L);

        when(blogMapper.selectById(anyLong())).thenReturn(blog);
        BlogDto dto = new BlogDto();
        assertThrows(BusinessException.class, () -> blogService.update(1L, 1L, dto));
    }

    @Test
    void delete_shouldThrowWhenNotFound() {
        when(blogMapper.selectById(anyLong())).thenReturn(null);
        assertThrows(BusinessException.class, () -> blogService.delete(1L, 999L));
    }
}
