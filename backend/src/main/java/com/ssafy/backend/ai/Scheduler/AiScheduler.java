package com.ssafy.backend.ai.Scheduler;

import com.ssafy.backend.ai.service.AiProblemService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AiScheduler {

    private final AiProblemService aiProblemService;

    /**
     * 오늘의 AI 바거슾 문제 생성 00:00:05
     */
    @Scheduled(cron = "5 0 0 * * *", zone = "Asia/Seoul")
    @Transactional
    public void createTodayAiProblem() {
        // 오늘의 AI 바거슾 생성 후 DB & Redis에 저장
        aiProblemService.getTodayProblem();
    }

//    // 23:59:55 오늘 도전자→DB 반영
//    @Scheduled(cron = "55 59 23 * * *", zone = "Asia/Seoul")
//    public void flushChallengers() {
//        problemRepo.findTodaysAiProblem()
//            .ifPresent(p -> game.flushChallengersToDb(p.getProblemId()));
//    }
}