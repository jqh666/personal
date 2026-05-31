package com.growth.modules.user.service.impl;

import com.growth.common.exception.BusinessException;
import com.growth.common.utils.JwtUtil;
import com.growth.common.utils.PasswordUtil;
import com.growth.modules.user.dto.*;
import com.growth.modules.user.entity.User;
import com.growth.modules.user.mapper.UserMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceImplTest {

    @Mock
    private UserMapper userMapper;

    @Mock
    private PasswordUtil passwordUtil;

    @Mock
    private JwtUtil jwtUtil;

    private UserServiceImpl userService;

    @BeforeEach
    void setUp() {
        userService = new UserServiceImpl(userMapper, passwordUtil, jwtUtil);
    }

    @Test
    void register_shouldSucceed() {
        when(userMapper.selectCountByEmail(anyString())).thenReturn(0L);
        when(userMapper.selectCountByUsername(anyString())).thenReturn(0L);
        when(passwordUtil.encode(anyString())).thenReturn("encoded");
        when(userMapper.insert(any())).thenReturn(1);

        RegisterDto dto = new RegisterDto();
        dto.setUsername("testuser");
        dto.setEmail("test@example.com");
        dto.setPassword("password123");

        UserVO result = userService.register(dto);
        assertNotNull(result);
        assertEquals("testuser", result.getUsername());
    }

    @Test
    void register_shouldThrowWhenEmailExists() {
        when(userMapper.selectCountByEmail(anyString())).thenReturn(1L);
        RegisterDto dto = new RegisterDto();
        dto.setUsername("testuser");
        dto.setEmail("existing@example.com");
        dto.setPassword("password123");

        assertThrows(BusinessException.class, () -> userService.register(dto));
    }

    @Test
    void login_shouldSucceed() {
        User user = new User();
        user.setId(1L);
        user.setEmail("test@example.com");
        user.setPassword("encoded");
        user.setUsername("testuser");
        user.setRole("USER");

        when(userMapper.selectByEmail(anyString())).thenReturn(user);
        when(passwordUtil.matches(anyString(), anyString())).thenReturn(true);
        when(jwtUtil.generateToken(anyLong(), anyString(), anyString())).thenReturn("token");

        LoginDto dto = new LoginDto();
        dto.setEmail("test@example.com");
        dto.setPassword("password123");

        LoginVO result = userService.login(dto);
        assertNotNull(result);
        assertEquals("token", result.getToken());
        assertNotNull(result.getUser());
    }

    @Test
    void login_shouldThrowWhenPasswordWrong() {
        User user = new User();
        user.setPassword("encoded");

        when(userMapper.selectByEmail(anyString())).thenReturn(user);
        when(passwordUtil.matches(anyString(), anyString())).thenReturn(false);

        LoginDto dto = new LoginDto();
        dto.setEmail("test@example.com");
        dto.setPassword("wrong");

        assertThrows(BusinessException.class, () -> userService.login(dto));
    }
}
