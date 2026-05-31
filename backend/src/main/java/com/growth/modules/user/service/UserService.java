package com.growth.modules.user.service;

import com.growth.modules.user.dto.*;

public interface UserService {

    UserVO register(RegisterDto dto);

    LoginVO login(LoginDto dto);

    UserVO getCurrentUser(Long userId);

    UserVO updateUser(Long userId, UpdateUserDto dto);

    void changePassword(Long userId, PasswordDto dto);
}
