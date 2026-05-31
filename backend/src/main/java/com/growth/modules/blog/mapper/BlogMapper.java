package com.growth.modules.blog.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.growth.modules.blog.entity.Blog;
import org.apache.ibatis.annotations.Select;

public interface BlogMapper extends BaseMapper<Blog> {

    @Select("SELECT COUNT(*) FROM blog WHERE slug = #{slug} AND deleted = 0")
    long selectCountBySlug(String slug);
}
