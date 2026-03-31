package com.translate.service;

import com.translate.entity.Level;
import com.translate.entity.UserProgress;
import com.translate.entity.Vocabulary;
import com.translate.repository.LevelRepository;
import com.translate.repository.UserProgressRepository;
import com.translate.repository.VocabularyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.*;

@Slf4j
@Service
@RequiredArgsConstructor
public class LearningService {

    private final LevelRepository levelRepository;
    private final VocabularyRepository vocabularyRepository;
    private final UserProgressRepository userProgressRepository;

    @PostConstruct
    public void initData() {
        if (levelRepository.count() == 0) {
            log.info("初始化学习关卡数据...");
            initBasicLevels();
            // 不再把单词卡保存为 Level，它们在前端单独加载 flashcards.json
            log.info("初始化学习数据完成。");
        }
    }

    private void initBasicLevels() {
        // 原有的一些日常场景
        Level level1 = new Level();
        level1.setName("基础问候");
        level1.setDescription("学习日常交流中最基本的问候语");
        level1.setOrderNum(1);
        level1 = levelRepository.save(level1);

        saveVocab(level1.getId(), "ᠰᠠᠢᠢᠨ ᠪᠠᠶᠢᠨ᠎ᠠ ᠤᠣ", "你好", "sain baina uu", "再见,谢谢,对不起");
        saveVocab(level1.getId(), "ᠪᠠᠶᠠᠷᠲᠠᠢ", "再见", "bayartai", "你好,谢谢,对不起");
        saveVocab(level1.getId(), "ᠪᠠᠶᠠᠷᠯᠠᠯ᠎ᠠ", "谢谢", "bayarlalaa", "你好,再见,对不起");
        saveVocab(level1.getId(), "ᠤᠴᠢᠷᠯᠠᠭᠠᠷᠠᠢ", "对不起", "uchirlaarai", "你好,再见,谢谢");

        Level level2 = new Level();
        level2.setName("家庭称呼");
        level2.setDescription("学习如何用蒙古语称呼家庭成员");
        level2.setOrderNum(2);
        level2 = levelRepository.save(level2);

        saveVocab(level2.getId(), "ᠠᠪᠤ", "爸爸", "aav", "妈妈,爷爷,奶奶");
        saveVocab(level2.getId(), "ᠡᠵᠢ", "妈妈", "eej", "爸爸,爷爷,奶奶");
        saveVocab(level2.getId(), "ᠠᠬ᠎ᠠ", "哥哥", "akh", "弟弟,姐姐,妹妹");
        saveVocab(level2.getId(), "ᠡᠭᠡᠴᠢ", "姐姐", "egch", "妹妹,哥哥,弟弟");

        Level level3 = new Level();
        level3.setName("常见数字");
        level3.setDescription("学习一到十的蒙古语表达");
        level3.setOrderNum(3);
        level3 = levelRepository.save(level3);

        saveVocab(level3.getId(), "ᠨᠢᠭᠡ", "一", "neg", "二,三,四");
        saveVocab(level3.getId(), "ᠬᠣᠶᠠᠷ", "二", "khoyor", "一,三,四");
        saveVocab(level3.getId(), "ᠭᠤᠷᠪᠠ", "三", "gurav", "一,二,四");
        saveVocab(level3.getId(), "ᠳᠥᠷᠪᠡ", "四", "duruv", "一,二,三");

        Level level4 = new Level();
        level4.setName("餐饮点餐");
        level4.setDescription("学习日常饮食和点餐用语");
        level4.setOrderNum(4);
        level4 = levelRepository.save(level4);

        saveVocab(level4.getId(), "ᠪᠢ ᠥᠯᠦᠰᠴᠦ ᠪᠠᠶᠢᠨ᠎ᠠ", "我饿了", "bi ulschu baina", "我渴了,我饱了,我困了");
        saveVocab(level4.getId(), "ᠤᠰᠤ ᠤᠤᠭᠤᠮᠠᠷ ᠪᠠᠶᠢᠨ᠎ᠠ", "我想喝水", "us uumaar baina", "我想吃饭,我想睡觉,我想回家");
        saveVocab(level4.getId(), "ᠡᠨᠡ ᠶᠠᠭᠤ ᠸᠡ", "这是什么？", "ene yuu we", "那是什么？,在哪里？,多少钱？");
        saveVocab(level4.getId(), "ᠠᠮᠲᠠᠲᠠᠢ ᠪᠠᠶᠢᠨ᠎ᠠ", "很好吃", "amtatai baina", "不好吃,太辣了,太咸了");

        Level level5 = new Level();
        level5.setName("交通出行");
        level5.setDescription("学习问路和乘坐交通工具用语");
        level5.setOrderNum(5);
        level5 = levelRepository.save(level5);

        saveVocab(level5.getId(), "ᠬᠠᠮᠢᠭ᠎ᠠ ᠪᠠᠶᠢᠨ᠎ᠠ", "在哪里", "khamigaa baina", "怎么走,多远,什么时间");
        saveVocab(level5.getId(), "ᠮᠠᠰᠢᠨ", "汽车", "mashin", "火车,飞机,自行车");
        saveVocab(level5.getId(), "ᠭᠠᠯᠲᠤ ᠲᠡᠷᠭᠡ", "火车", "galt tereg", "汽车,飞机,自行车");
        saveVocab(level5.getId(), "ᠨᠢᠰᠬᠦ ᠣᠩᠭᠣᠴᠠ", "飞机", "niskh ongots", "汽车,火车,自行车");

        Level level6 = new Level();
        level6.setName("时间天气");
        level6.setDescription("学习表达时间和天气的用语");
        level6.setOrderNum(6);
        level6 = levelRepository.save(level6);

        saveVocab(level6.getId(), "ᠥᠨᠥᠳᠥᠷ", "今天", "unudr", "明天,昨天,后天");
        saveVocab(level6.getId(), "ᠮᠠᠷᠭᠠᠰᠢ", "明天", "margash", "今天,昨天,后天");
        saveVocab(level6.getId(), "ᠪᠣᠷᠣᠭ᠎ᠠ ᠣᠷᠣᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ", "下雨了", "boroo orj baina", "下雪了,刮风了,天晴了");
        saveVocab(level6.getId(), "ᠴᠠᠰᠤ ᠣᠷᠣᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ", "下雪了", "tsas orj baina", "下雨了,刮风了,天晴了");
    }

    // 已删除把单词卡数据作为关卡插入数据库的方法

    private void saveVocab(Long levelId, String mn, String zh, String pron, String wrongOptions) {
        Vocabulary v = new Vocabulary();
        v.setLevelId(levelId);
        v.setMongolian(mn);
        v.setChinese(zh);
        v.setPronunciation(pron);
        v.setWrongOptions(wrongOptions);
        vocabularyRepository.save(v);
    }

    public List<Level> getAllLevels() {
        return levelRepository.findAllByOrderByOrderNumAsc();
    }

    public List<Vocabulary> getVocabulariesByLevel(Long levelId) {
        return vocabularyRepository.findByLevelId(levelId);
    }

    public Map<String, Object> getUserProgress(Long userId) {
        List<UserProgress> progressList = userProgressRepository.findByUserId(userId);
        Map<String, Object> result = new HashMap<>();
        for (UserProgress p : progressList) {
            result.put(p.getLevelId().toString(), p);
        }
        return result;
    }

    public UserProgress saveProgress(Long userId, Long levelId, Integer score) {
        Optional<UserProgress> opt = userProgressRepository.findByUserIdAndLevelId(userId, levelId);
        UserProgress progress;
        if (opt.isPresent()) {
            progress = opt.get();
            if (score > progress.getScore()) {
                progress.setScore(score);
            }
            progress.setCompleted(true);
        } else {
            progress = new UserProgress();
            progress.setUserId(userId);
            progress.setLevelId(levelId);
            progress.setScore(score);
            progress.setCompleted(true);
        }
        return userProgressRepository.save(progress);
    }
}
