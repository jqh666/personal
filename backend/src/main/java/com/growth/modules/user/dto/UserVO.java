package com.growth.modules.user.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class UserVO {

    private Long id;
    private String username;
    private String email;
    private String nickname;
    private String avatar;
    private LocalDate birthday;
    private String role;
    private LocalDateTime createTime;
}
