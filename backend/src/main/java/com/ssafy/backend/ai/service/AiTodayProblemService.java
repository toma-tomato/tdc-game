package com.ssafy.backend.ai.service;

import com.ssafy.backend.ai.dto.request.AiProblemRequestDto;
import com.ssafy.backend.ai.dto.response.AiProblemResponseDto;
import com.ssafy.backend.common.enums.Source;
import com.ssafy.backend.entity.Genre;
import com.ssafy.backend.entity.Problem;
import com.ssafy.backend.entity.ProblemGenre;
import com.ssafy.backend.entity.ProblemInfo;
import com.ssafy.backend.memory.type.Difficulty;
import com.ssafy.backend.repository.GenreRepository;
import com.ssafy.backend.repository.ProblemGenreRepository;
import com.ssafy.backend.repository.ProblemInfoRepository;
import com.ssafy.backend.repository.ProblemRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Collections;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AiTodayProblemService {

    private final ProblemRepository problemRepository;
    private final AiProblemService aiProblemService;
    private final GenreRepository genreRepository;
    private final ProblemGenreRepository problemGenreRepository;
    private final ProblemInfoRepository problemInfoRepository;

    /**
     * 오늘의 AI 바거슾 생성 후 DB에 저장
     */
    public void generateAiTodayProblem() {
        // 이미 생성한 문제가 있는지 확인
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(LocalTime.MAX);
        if (problemRepository.existsBySourceAndCreatedAtBetween(Source.AI, startOfDay, endOfDay)) {
            return;
        }

        // 랜덤 장르 하나 가져오기
        Genre randomGenre = genreRepository.findRandomGenre()
            .orElseThrow(() -> new IllegalStateException("생성 가능한 장르가 없습니다.")); // todo; response 연결

        // 문제 생성
        AiProblemResponseDto aiProblemResponseDto = aiProblemService.generateAiProblem(new AiProblemRequestDto(
            Collections.singletonList(randomGenre.getName())));

        // 문제 본문, 제목, 정답 등을 저장
        Problem newProblem = Problem.builder()
            .creatorId(-1L) // todo; AI 생성인데 뭘로 둬야 할까?
            .title(aiProblemResponseDto.getTitle())
            .content(aiProblemResponseDto.getContent())
            .answer(aiProblemResponseDto.getAnswer())
            .source(Source.AI)
            .createdAt(LocalDateTime.now())
            .build();
        Problem saved = problemRepository.save(newProblem);

        // 난이도, 좋아요 수, 플레이 수 등 부가 정보 저장
        ProblemInfo info = ProblemInfo.builder()
            .id(saved.getId())
            .difficulty(Difficulty.NORMAL) // todo; AI 생성이므로 뭘로 두지?
            .likes(0)
            .playCount(0)
            .successCount(0)
            .successRate(0.0)
            .build();

        problemInfoRepository.save(info);

        // 장르 매핑
        ProblemGenre problemGenre = ProblemGenre.builder()
            .problemId(saved.getId())
            .genreId(randomGenre.getId())
            .build();

        problemGenreRepository.save(problemGenre);
    }


}