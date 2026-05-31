package com.growth.modules.user.service.impl;

import com.growth.common.exception.BusinessException;
import com.growth.common.result.ResultCode;
import com.growth.common.utils.JwtUtil;
import com.growth.common.utils.PasswordUtil;
import com.growth.modules.user.dto.*;
import com.growth.modules.user.entity.User;
import com.growth.modules.user.mapper.UserMapper;
import com.growth.modules.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserMapper userMapper;
    private final PasswordUtil passwordUtil;
    private final JwtUtil jwtUtil;
    private final RedisTemplate<String, Object> redisTemplate;

    @Override
    public UserVO register(RegisterDto dto) {
        if (userMapper.selectCountByEmail(dto.getEmail()) > 0) {
            throw new BusinessException(ResultCode.USER_EXISTS, "邮箱已被注册");
        }
        if (userMapper.selectCountByUsername(dto.getUsername()) > 0) {
            throw new BusinessException(ResultCode.USER_EXISTS, "用户名已被使用");
        }

        User user = new User();
        BeanUtils.copyProperties(dto, user);
        user.setPassword(passwordUtil.encode(dto.getPassword()));
        user.setNickname(dto.getNickname() != null ? dto.getNickname() : dto.getUsername());
        user.setRole("USER");
        user.setStatus(1);

        userMapper.insert(user);
        return toVO(user);
    }

    @Override
    public LoginVO login(LoginDto dto) {
        if (dto.getCaptchaKey() != null && dto.getCaptchaCode() != null) {
            String redisKey = "captcha:" + dto.getCaptchaKey();
            String storedCode = (String) redisTemplate.opsForValue().get(redisKey);
            redisTemplate.delete(redisKey);
            if (storedCode == null || !storedCode.equalsIgnoreCase(dto.getCaptchaCode())) {
                throw new BusinessException(ResultCode.BAD_REQUEST, "验证码错误或已过期");
            }
        }

        User user = userMapper.selectByEmail(dto.getEmail());
        if (user == null) {
            throw new BusinessException(ResultCode.USER_NOT_FOUND);
        }
        if (!passwordUtil.matches(dto.getPassword(), user.getPassword())) {
            throw new BusinessException(ResultCode.PASSWORD_ERROR);
        }

        String token = jwtUtil.generateToken(user.getId(), user.getUsername(), user.getRole());

        LoginVO loginVO = new LoginVO();
        loginVO.setToken(token);
        loginVO.setUser(toVO(user));
        return loginVO;
    }

    @Override
    public UserVO getCurrentUser(Long userId) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException(ResultCode.USER_NOT_FOUND);
        }
        return toVO(user);
    }

    @Override
    public UserVO updateUser(Long userId, UpdateUserDto dto) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException(ResultCode.USER_NOT_FOUND);
        }

        if (dto.getNickname() != null) user.setNickname(dto.getNickname());
        if (dto.getAvatar() != null) user.setAvatar(dto.getAvatar());
        if (dto.getBirthday() != null) user.setBirthday(dto.getBirthday());

        userMapper.updateById(user);
        return toVO(user);
    }

    @Override
    public void changePassword(Long userId, PasswordDto dto) {
        User user = userMapper.selectById(userId);
        if (user == null) throw new BusinessException(ResultCode.USER_NOT_FOUND);
        if (!passwordUtil.matches(dto.getOldPassword(), user.getPassword())) {
            throw new BusinessException(ResultCode.PASSWORD_ERROR);
        }
        user.setPassword(passwordUtil.encode(dto.getNewPassword()));
        userMapper.updateById(user);
    }

    private UserVO toVO(User user) {
        UserVO vo = new UserVO();
        BeanUtils.copyProperties(user, vo);
        return vo;
    }
}
