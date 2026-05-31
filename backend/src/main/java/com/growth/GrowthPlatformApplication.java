package com.growth;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.growth.modules.*.mapper")
public class GrowthPlatformApplication {

    public static void main(String[] args) {
        SpringApplication.run(GrowthPlatformApplication.class, args);
    }
}
