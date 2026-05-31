package com.growth.modules.user.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class UpdateUserDto {

    private String nickname;

    private String avatar;

    private LocalDate birthday;
}
