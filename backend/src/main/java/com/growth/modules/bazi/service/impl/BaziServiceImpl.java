package com.growth.modules.bazi.service.impl;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.growth.common.exception.BusinessException;
import com.growth.common.result.ResultCode;
import com.growth.common.utils.BaziUtil;
import com.growth.modules.bazi.dto.BaziCalculateDto;
import com.growth.modules.bazi.dto.BaziVO;
import com.growth.modules.bazi.entity.BaziChart;
import com.growth.modules.bazi.mapper.BaziChartMapper;
import com.growth.modules.bazi.service.BaziService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class BaziServiceImpl implements BaziService {

    private final BaziChartMapper baziChartMapper;
    private final ObjectMapper objectMapper;

    @Override
    public BaziVO calculate(Long userId, BaziCalculateDto dto) {
        Map<String, Object> result = BaziUtil.calculate(
                dto.getBirthDate().getYear(),
                dto.getBirthDate().getMonthValue(),
                dto.getBirthDate().getDayOfMonth(),
                dto.getBirthHour() != null ? dto.getBirthHour() : 12,
                dto.getGender() != null ? dto.getGender() : 0
        );

        BaziChart chart = new BaziChart();
        chart.setUserId(userId);
        chart.setName(dto.getName());
        chart.setBirthDate(dto.getBirthDate());
        chart.setBirthHour(dto.getBirthHour());
        chart.setGender(dto.getGender());
        chart.setYearPillar((String) result.get("yearPillar"));
        chart.setMonthPillar((String) result.get("monthPillar"));
        chart.setDayPillar((String) result.get("dayPillar"));
        chart.setHourPillar((String) result.get("hourPillar"));
        chart.setYearAnimal((String) result.get("yearAnimal"));
        chart.setLuckScore((Integer) result.get("luckScore"));
        chart.setMissingElement((String) result.get("missingElement"));
        chart.setDescription((String) result.get("description"));

        try {
            chart.setFiveElements(objectMapper.writeValueAsString(result.get("fiveElements")));
        } catch (JsonProcessingException e) {
            chart.setFiveElements("{}");
        }

        baziChartMapper.insert(chart);
        return toVO(chart);
    }

    @Override
    public BaziVO getById(Long userId, Long chartId) {
        BaziChart chart = baziChartMapper.selectById(chartId);
        if (chart == null || !chart.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.NOT_FOUND, "排盘记录不存在");
        }
        return toVO(chart);
    }

    @Override
    public IPage<BaziVO> list(Long userId, int page, int size) {
        return baziChartMapper.selectPage(
                new Page<>(page, size),
                new com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper<BaziChart>()
                        .eq(BaziChart::getUserId, userId)
                        .orderByDesc(BaziChart::getCreateTime)
        ).convert(this::toVO);
    }

    @Override
    public void delete(Long userId, Long chartId) {
        BaziChart chart = baziChartMapper.selectById(chartId);
        if (chart == null || !chart.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.NOT_FOUND, "排盘记录不存在");
        }
        baziChartMapper.deleteById(chartId);
    }

    @SuppressWarnings("unchecked")
    private BaziVO toVO(BaziChart chart) {
        BaziVO vo = new BaziVO();
        BeanUtils.copyProperties(chart, vo);
        try {
            vo.setFiveElements(objectMapper.readValue(chart.getFiveElements(), Map.class));
        } catch (Exception e) {
            vo.setFiveElements(Map.of());
        }
        return vo;
    }
}
