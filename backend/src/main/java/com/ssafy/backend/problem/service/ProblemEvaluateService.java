package com.ssafy.backend.problem.service;

import com.ssafy.backend.problem.dto.Request.ProblemEvaluateRequestDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProblemEvaluateService {

    // Redis에 문자열 기반 데이터를 저장/조회
    private final StringRedisTemplate redisTemplate;

    public void evaluateProblem(Long userId, ProblemEvaluateRequestDto request) {
        Long problemId = request.getProblemId();
        boolean isLike = request.isLike();

        // 필수 정보가 누락됐거나 좋아요가 아닌 경우 무시
        if (problemId == null || !isLike) {
            log.info("평가 생략: userId={}, problemId={}, isLike={}", userId, problemId, isLike);
            return;
        }

        // 좋아요 수를 저장할 Redis 키
        String likeKey = String.format("problem:%d:likes", problemId);

        // 이미 평가한 유저를 체크할 Redis 키
        String voterKey = String.format("problem:%d:voters", problemId);

        // 해당 유저가 voter Set에 이미 포함되어 있는지 체크하고, 없으면 추가
        Long added = redisTemplate.opsForSet().add(voterKey, userId.toString());

        if (added != null && added > 0) {
            // 처음 평가한 유저인 경우, 좋아요 수 증가
            redisTemplate.opsForValue().increment(likeKey);
            log.info("좋아요 저장 완료: problemId={}, userId={}", problemId, userId);
        } else {
            // 이미 평가했으면 중복 처리 방지
            log.info("이미 평가한 유저: problemId={}, userId={}", problemId, userId);
        }
    }
}
