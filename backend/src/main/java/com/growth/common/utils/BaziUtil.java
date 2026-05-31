package com.growth.common.utils;

import java.time.LocalDate;
import java.util.*;

public class BaziUtil {

    private static final String[] STEMS = {"甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"};
    private static final String[] BRANCHES = {"子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"};
    private static final String[] ANIMALS = {"鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"};

    private static final String[] ELEMENTS = {"木", "木", "火", "火", "土", "土", "金", "金", "水", "水"};
    private static final String[] BRANCH_ELEMENTS = {"水", "土", "木", "木", "土", "火", "火", "土", "金", "金", "土", "水"};

    public static String getYearStem(int year) {
        return STEMS[(year - 4) % 10];
    }

    public static String getYearBranch(int year) {
        return BRANCHES[(year - 4) % 12];
    }

    public static String getYearAnimal(int year) {
        return ANIMALS[(year - 4) % 12];
    }

    public static String getMonthStem(int year, int month) {
        int yearStemIndex = (year - 4) % 10;
        int startIndex = (yearStemIndex % 5) * 2;
        int stemIndex = (startIndex + (month - 1)) % 10;
        return STEMS[stemIndex];
    }

    public static String getMonthBranch(int month) {
        return BRANCHES[(month + 1) % 12];
    }

    public static String getDayStem(LocalDate date) {
        long julian = toJulian(date);
        return STEMS[(int) ((julian + 15) % 10)];
    }

    public static String getDayBranch(LocalDate date) {
        long julian = toJulian(date);
        return BRANCHES[(int) ((julian + 13) % 12)];
    }

    public static String getHourStem(String dayStem, int hour) {
        int dayStemIndex = indexOf(STEMS, dayStem);
        int branchIndex = (hour + 1) / 2 % 12;
        int stemIndex = (dayStemIndex % 5) * 2 + branchIndex / 2;
        return STEMS[stemIndex % 10];
    }

    public static String getHourBranch(int hour) {
        return BRANCHES[(hour + 1) / 2 % 12];
    }

    public static Map<String, Object> calculate(int year, int month, int day, int hour, int gender) {
        LocalDate date = LocalDate.of(year, month, day);

        String yStem = getYearStem(year);
        String yBranch = getYearBranch(year);
        String mStem = getMonthStem(year, month);
        String mBranch = getMonthBranch(month);
        String dStem = getDayStem(date);
        String dBranch = getDayBranch(date);
        String hStem = getHourStem(dStem, hour);
        String hBranch = getHourBranch(hour);

        String yearPillar = yStem + yBranch;
        String monthPillar = mStem + mBranch;
        String dayPillar = dStem + dBranch;
        String hourPillar = hStem + hBranch;

        Map<String, Integer> elements = new LinkedHashMap<>();
        String[] all = {yStem, yBranch, mStem, mBranch, dStem, dBranch, hStem, hBranch};
        for (String s : all) {
            String e = getElement(s);
            elements.put(e, elements.getOrDefault(e, 0) + 1);
        }

        for (String el : new String[]{"金", "木", "水", "火", "土"}) {
            elements.putIfAbsent(el, 0);
        }

        Random rng = new Random(year * 10000 + month * 100 + day);
        int luckScore = 50 + rng.nextInt(41);

        String missing = "";
        for (Map.Entry<String, Integer> e : elements.entrySet()) {
            if (e.getValue() == 0) missing += e.getKey();
        }
        if (missing.isEmpty()) missing = "五行俱全";

        String description = generateDescription(yearPillar, monthPillar, dayPillar, hourPillar,
                getYearAnimal(year), luckScore, missing, gender, elements);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("yearPillar", yearPillar);
        result.put("monthPillar", monthPillar);
        result.put("dayPillar", dayPillar);
        result.put("hourPillar", hourPillar);
        result.put("yearAnimal", getYearAnimal(year));
        result.put("fiveElements", elements);
        result.put("missingElement", missing);
        result.put("luckScore", luckScore);
        result.put("description", description);
        return result;
    }

    private static String getElement(String s) {
        for (int i = 0; i < STEMS.length; i++) {
            if (STEMS[i].equals(s)) return ELEMENTS[i];
        }
        for (int i = 0; i < BRANCHES.length; i++) {
            if (BRANCHES[i].equals(s)) return BRANCH_ELEMENTS[i];
        }
        return "土";
    }

    private static int indexOf(String[] arr, String val) {
        for (int i = 0; i < arr.length; i++) if (arr[i].equals(val)) return i;
        return 0;
    }

    private static long toJulian(LocalDate date) {
        long y = date.getYear();
        long m = date.getMonthValue();
        long d = date.getDayOfMonth();
        if (m <= 2) { y--; m += 12; }
        long a = y / 100;
        long b = 2 - a + a / 4;
        return (long) (365.25 * (y + 4716)) + (int) (30.6001 * (m + 1)) + d + b - 1524;
    }

    private static String generateDescription(String yearP, String monthP, String dayP, String hourP,
                                                String animal, int score, String missing, int gender,
                                                Map<String, Integer> elements) {
        String[] compliments = {
                "命局中有独特之处", "天生具有探索精神", "性格温和而坚定",
                "心有猛虎，细嗅蔷薇", "未来充满无限可能"
        };
        String[] advices = {
                "多关注内心真实想法", "记得照顾好自己", "保持好奇心和学习的热情",
                "与人相处时多一些耐心", "偶尔放慢脚步，欣赏沿途的风景"
        };
        String[] fortunes = {
                "近期运势稳中有升", "桃花运不错哦", "事业上会有新的机遇",
                "财运方面宜守不宜攻", "健康运良好，保持运动习惯",
                "人际关系方面会有惊喜"
        };
        Random rng = new Random(yearP.hashCode() + dayP.hashCode());
        String genderText = gender == 1 ? "男" : "女";

        return String.format(
                "【%s命 %s年属%s】\n四柱：%s %s %s %s\n\n%s。日主坐于%s，%s。\n\n五行分布：木%d 火%d 土%d 金%d 水%d\n缺：%s\n%s\n\n运势评分：%d/100\n\n💡 趣味建议：%s\n🔮 近期提示：%s",
                genderText, animal, animal,
                yearP, monthP, dayP, hourP,
                compliments[rng.nextInt(compliments.length)],
                dayP.charAt(1), advices[rng.nextInt(advices.length)],
                elements.get("木"), elements.get("火"), elements.get("土"),
                elements.get("金"), elements.get("水"),
                missing,
                fortunes[rng.nextInt(fortunes.length)],
                score,
                advices[rng.nextInt(advices.length)],
                fortunes[rng.nextInt(fortunes.length)]
        );
    }

    public static Map<String, Object> dailyFortune(LocalDate date, int luckScore) {
        Random rng = new Random(date.toEpochDay() + luckScore);
        Map<String, Object> fortune = new LinkedHashMap<>();
        fortune.put("date", date.toString());
        fortune.put("overall", 40 + rng.nextInt(41));
        fortune.put("career", 40 + rng.nextInt(41));
        fortune.put("love", 40 + rng.nextInt(41));
        fortune.put("wealth", 40 + rng.nextInt(41));
        fortune.put("health", 40 + rng.nextInt(41));

        String[] colors = {"#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8"};
        fortune.put("luckyColor", colors[rng.nextInt(colors.length)]);
        fortune.put("luckyNumber", 1 + rng.nextInt(9));

        String[] tips = {
                "今天适合尝试新事物", "保持微笑，好运自然来",
                "注意倾听他人的声音", "相信自己，你可以的",
                "今天宜独处思考", "适合和朋友聚聚",
                "做一些让自己开心的事", "放慢脚步，感受生活"
        };
        fortune.put("advice", tips[rng.nextInt(tips.length)]);

        return fortune;
    }

    public static String dailySign(LocalDate date) {
        Random rng = new Random(date.toEpochDay());

        String[][] signs = {
                {"🌟", "今日之星", "今天的你闪闪发光，所有的努力都在开花结果"},
                {"🌱", "萌芽", "每一个伟大的成就都始于小小的种子"},
                {"🌊", "顺势", "像水一样柔软，却有无穷的力量"},
                {"🔥", "热情", "你的热情会感染身边的每一个人"},
                {"🌙", "宁静", "内心的平静是最好的状态"},
                {"☀️", "光芒", "即使是最平凡的一天，也值得被照亮"},
                {"🌸", "绽放", "做一朵自由绽放的花，不为了谁，只为自己"},
                {"🍀", "好运", "好运正在赶来的路上，保持期待"},
                {"🌈", "彩虹", "风雨过后，会有最美的彩虹"},
                {"🦋", "蜕变", "每一次蜕变都是成长的礼物"},
                {"🌺", "美好", "生活中有很多小美好，等着你去发现"},
                {"🎵", "旋律", "生活的旋律由你自己谱写"},
                {"🍃", "微风", "让烦恼像落叶一样随风而去"},
                {"⭐", "希望", "永远不要放弃希望，它是黑暗中的光"},
        };

        int idx = (int) (Math.abs(rng.nextLong()) % signs.length);
        String[] sign = signs[idx];
        return String.format("{\"emoji\":\"%s\",\"title\":\"%s\",\"content\":\"%s\"}", sign[0], sign[1], sign[2]);
    }
}
