package com.ssafy.backend.problem.service;

import com.ssafy.backend.common.enums.Difficulty;
import com.ssafy.backend.entity.Problem;
import com.ssafy.backend.entity.ProblemInfo;
import com.ssafy.backend.memory.MemoryProblem;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.problem.dto.Response.ProblemSelectResponseDto;
import com.ssafy.backend.repository.GenreRepository;
import com.ssafy.backend.repository.ProblemInfoRepository;
import com.ssafy.backend.repository.ProblemRepository;
import com.ssafy.backend.repository.UserRepository;
import com.ssafy.backend.repository.memory.api.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProblemSelectService {

    private final ProblemRepository problemRepository;
    private final ProblemInfoRepository problemInfoRepository;
    private final RoomRepository roomRepository;
    private final GenreRepository genreRepository;
    private final UserRepository userRepository;

    public ProblemSelectResponseDto selectProblem(long roomId, long userId, Long problemId) {
        // 방 찾기
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("방이 없습니다."));

        if (room.getHostId() != userId) {
            throw new IllegalStateException("방장만 문제를 선택할 수 있습니다.");
        }

        Problem problem = problemRepository.findById(problemId)
                .orElseThrow(() -> new IllegalArgumentException("문제가 없습니다."));

        ProblemInfo problemInfo = problemInfoRepository.findByProblemId(problemId)
                .orElseThrow(() -> new IllegalArgumentException("해당 문제의 난이도 정보가 없습니다."));

        Difficulty difficulty = problemInfo.getDifficulty();

        List<String> genreNames = genreRepository.findGenresByProblemId(problemId);
        String nickname = userRepository.findNicknameById(problem.getCreatorId());

        com.ssafy.backend.memory.type.Difficulty memoryDifficulty =
                com.ssafy.backend.memory.type.Difficulty.valueOf(problemInfo.getDifficulty().name());

        // 메모리에 저장할 문제 구성
        MemoryProblem memoryProblem = MemoryProblem.builder()
                .problemId(UUID.randomUUID().toString())
                .title(problem.getTitle())
                .content(problem.getContent())
                .answer(problem.getAnswer())
                .genre(genreNames.get(0))
                .genres(genreNames)
                .difficulty(memoryDifficulty)
                .creatorId(problem.getCreatorId())
                .creatorNickname(nickname)
                .source(problem.getSource().name())
                .build();

        room.setSelectedProblem(memoryProblem);

        return ProblemSelectResponseDto.builder()
                .title(problem.getTitle())
                .content(problem.getContent())
                .answer(problem.getAnswer())
                .genres(genreNames)
                .difficulty(problemInfo.getDifficulty())
                .source(problem.getSource())
                .creator(ProblemSelectResponseDto.CreatorInfo.builder()
                        .id(String.valueOf(problem.getCreatorId()))
                        .nickname(nickname)
                        .build())
                .build();
    }
}