package com.ssafy.backend.problem.service;

import com.ssafy.backend.entity.ProblemLike;
import com.ssafy.backend.repository.ProblemLikeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProblemLikeService {

    private final ProblemLikeRepository problemLikeRepository;
    private final RedisTemplate<String, Object> redisTemplate;

    private static final String LIKE_KEY_PREFIX = "problem:like:";
    private static final String USER_LIKE_KEY_PREFIX = "user:like:";

    @Transactional
    public boolean addLike(Long userId, Long problemId) {
        String likeKey = LIKE_KEY_PREFIX + problemId;
        String userLikeKey = USER_LIKE_KEY_PREFIX + userId;

        try {
            // Redis에서 이미 좋아요했는지 확인
            boolean alreadyLiked = Boolean.TRUE.equals(
                    redisTemplate.opsForSet().isMember(likeKey, userId)
            );

            if (alreadyLiked) {
                log.warn("이미 좋아요한 문제입니다: userId={}, problemId={}", userId, problemId);
                return false;
            }

            // ✅ JPA 메서드명 수정
            if (problemLikeRepository.existsByUserIdAndProblemId(userId, problemId)) {
                log.warn("DB에 이미 좋아요 기록이 존재합니다: userId={}, problemId={}", userId, problemId);
                redisTemplate.opsForSet().add(likeKey, userId);
                redisTemplate.opsForSet().add(userLikeKey, problemId);
                return false;
            }

            // 좋아요 추가
            redisTemplate.opsForSet().add(likeKey, userId);
            redisTemplate.opsForSet().add(userLikeKey, problemId);
            redisTemplate.expire(likeKey, Duration.ofDays(7));
            redisTemplate.expire(userLikeKey, Duration.ofDays(7));

            ProblemLike problemLike = ProblemLike.builder()
                    .userId(userId)
                    .problemId(problemId)
                    .build();
            problemLikeRepository.save(problemLike);

            log.info("좋아요 추가 완료: userId={}, problemId={}", userId, problemId);
            return true;

        } catch (Exception e) {
            log.error("좋아요 처리 중 오류 발생: userId={}, problemId={}", userId, problemId, e);
            throw new RuntimeException("좋아요 처리 중 오류가 발생했습니다.", e);
        }
    }

    public long getLikeCount(Long problemId) {
        String likeKey = LIKE_KEY_PREFIX + problemId;

        try {
            Long redisCount = redisTemplate.opsForSet().size(likeKey);
            if (redisCount != null && redisCount > 0) {
                return redisCount;
            }
        } catch (Exception e) {
            log.error("좋아요 수 조회 중 Redis 오류: problemId={}", problemId, e);
        }

        // ✅ Redis 조회 실패 시 DB 조회
        Long dbCount = problemLikeRepository.countByProblemId(problemId);
        return dbCount != null ? dbCount : 0L;
    }

    public boolean isLikedByUser(Long userId, Long problemId) {
        String likeKey = LIKE_KEY_PREFIX + problemId;

        try {
            Boolean isLiked = redisTemplate.opsForSet().isMember(likeKey, userId);
            if (Boolean.TRUE.equals(isLiked)) {
                return true;
            }
        } catch (Exception e) {
            log.error("Redis 오류로 인해 좋아요 여부 확인 실패: userId={}, problemId={}", userId, problemId, e);
        }

        // ✅ Redis 조회 실패 시 DB 확인
        return problemLikeRepository.existsByUserIdAndProblemId(userId, problemId);
    }
}
