package com.growth.modules.bazi.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.growth.modules.bazi.dto.BaziCalculateDto;
import com.growth.modules.bazi.dto.BaziVO;

public interface BaziService {
    BaziVO calculate(Long userId, BaziCalculateDto dto);
    BaziVO getById(Long userId, Long chartId);
    IPage<BaziVO> list(Long userId, int page, int size);
    void delete(Long userId, Long chartId);
}
