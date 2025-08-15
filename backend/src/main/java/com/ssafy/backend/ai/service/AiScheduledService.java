package com.ssafy.backend.ai.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AiScheduledService {

    private final AiTodayProblemService aiTodayProblemService;

    // 00:00:05 문제 생성 (실서비스는 AI 호출해서 채움)
    @Scheduled(cron = "5 0 0 * * *", zone = "Asia/Seoul")
    @Transactional
    public void createTodayAiProblem() {
        // 오늘의 AI 바거슾 생성 후 DB에 저장
        aiTodayProblemService.generateAiTodayProblem();
    }

//    // 23:59:55 오늘 도전자→DB 반영
//    @Scheduled(cron = "55 59 23 * * *", zone = "Asia/Seoul")
//    public void flushChallengers() {
//        problemRepo.findTodaysAiProblem()
//            .ifPresent(p -> game.flushChallengersToDb(p.getProblemId()));
//    }
}