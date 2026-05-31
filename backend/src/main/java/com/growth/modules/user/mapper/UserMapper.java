package com.growth.modules.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.growth.modules.user.entity.User;
import org.apache.ibatis.annotations.Select;

public interface UserMapper extends BaseMapper<User> {

    @Select("SELECT * FROM user WHERE email = #{email} AND deleted = 0")
    User selectByEmail(String email);

    @Select("SELECT COUNT(*) FROM user WHERE email = #{email} AND deleted = 0")
    long selectCountByEmail(String email);

    @Select("SELECT COUNT(*) FROM user WHERE username = #{username} AND deleted = 0")
    long selectCountByUsername(String username);
}
