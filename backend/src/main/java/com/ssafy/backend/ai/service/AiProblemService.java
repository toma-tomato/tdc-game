package com.ssafy.backend.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.backend.ai.dto.request.AiProblemRequestDto;
import com.ssafy.backend.ai.dto.request.AnswerCheckRequestDto;
import com.ssafy.backend.ai.dto.request.GmsApiRequestDto;
import com.ssafy.backend.ai.dto.request.QuestionRequestDto;
import com.ssafy.backend.ai.dto.response.AiProblemResponseDto;
import com.ssafy.backend.ai.dto.response.AnswerCheckResponseDto;
import com.ssafy.backend.ai.dto.response.GmsApiResponseDto;
import com.ssafy.backend.ai.dto.response.QuestionResponseDto;
import com.ssafy.backend.entity.Problem;
import com.ssafy.backend.memory.type.Difficulty;
import com.ssafy.backend.repository.ProblemRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
@RequiredArgsConstructor
@Slf4j
public class AiProblemService {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final ProblemRepository problemRepository;

    @Value("${gms.api.key}")
    private String apiKey;

    @Value("${gms.api.base-url}")
    private String baseUrl;

    @Value("${gms.api.model}")
    private String model;

    public AiProblemResponseDto generateAiProblem(AiProblemRequestDto request) {
        try {
            // 프롬프트 생성
            String prompt = createPrompt(request.getGenres());

            // GMS API 요청 생성
            GmsApiRequestDto gmsRequest = createGmsRequest(prompt);

            // API 호출
            GmsApiResponseDto gmsResponse = callGmsApi(gmsRequest);

            // 응답 파싱
            return parseAiResponse(gmsResponse, request.getGenres());

        } catch (Exception e) {
            log.error("AI 문제 생성 실패: {}", e.getMessage(), e);
            throw new RuntimeException("AI 문제 생성 중 오류가 발생했습니다.");
        }
    }

    private String createPrompt(List<String> genres) {
        return String.format(
                "다음 장르에 맞는 이야기식 스무고개 문제를 생성해주세요: %s\n\n" +
                        "이야기식 스무고개는 흥미로운 상황을 제시하고 그 이유나 배경을 맞히는 추리 게임입니다.\n" +
                        "플레이어들은 예/아니오로 답할 수 있는 질문을 통해 숨겨진 진실을 찾아야 합니다.\n\n" +
                        "요구사항:\n" +
                        "1. 제목은 호기심을 자극하는 간단한 문구로 작성\n" +
                        "2. 상황 설명은 3-5문장으로 구성하되, 마지막에는 반드시 의문을 제기하는 질문으로 마무리\n" +
                        "   (예: '왜 그랬을까요?', '어떻게 가능했을까요?', '무엇이 문제였을까요?' 등)\n" +
                        "3. 정답은 상황의 핵심 포인트와 숨겨진 배경을 구체적으로 설명\n" +
                        "4. 장르에 맞는 분위기와 소재를 활용하되, 진부하지 않은 창의적인 설정 사용\n" +
                        "5. 난이도별 특징:\n" +
                        "   - EASY: 비교적 단순한 반전, 일반적인 상식으로 추론 가능\n" +
                        "   - NORMAL: 중간 수준의 사고력 필요, 여러 가지 가능성 고려 필요\n" +
                        "   - HARD: 복잡한 배경지식이나 다단계 추론 필요\n\n" +
                        "JSON 형식으로 답변해주세요:\n" +
                        "{\n" +
                        "  \"title\": \"문제 제목\",\n" +
                        "  \"content\": \"상황 설명 (의문형 질문으로 마무리)\",\n" +
                        "  \"answer\": \"상세한 정답 설명\",\n" +
                        "  \"difficulty\": \"EASY|NORMAL|HARD 중 하나\"\n" +
                        "}",
                String.join(", ", genres)
        );
    }

    private GmsApiRequestDto createGmsRequest(String prompt) {
        GmsApiRequestDto.Message systemMessage = new GmsApiRequestDto.Message("system",
                "당신은 이야기식 스무고개 문제를 만드는 전문가입니다. " +
                        "다양한 소재와 창의적인 상황을 활용하여 흥미롭고 독창적인 문제를 만들어주세요. " +
                        "진부한 설정보다는 참신하고 예상치 못한 반전이 있는 문제를 선호합니다.");
        GmsApiRequestDto.Message userMessage = new GmsApiRequestDto.Message("user", prompt);

        return new GmsApiRequestDto(model, List.of(systemMessage, userMessage), 1000, 0.9);
    }

    private GmsApiResponseDto callGmsApi(GmsApiRequestDto request) {
        return webClient.post()
                .uri(baseUrl + "/v1/chat/completions")
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(GmsApiResponseDto.class)
                .block();
    }

    private AiProblemResponseDto parseAiResponse(GmsApiResponseDto gmsResponse, List<String> genres) {
        try {
            String content = gmsResponse.getChoices().get(0).getMessage().getContent();

            // JSON 부분만 추출 (```json ``` 제거)
            String jsonContent = content;
            if (content.contains("```json")) {
                jsonContent = content.substring(content.indexOf("```json") + 7, content.lastIndexOf("```"));
            } else if (content.contains("```")) {
                jsonContent = content.substring(content.indexOf("```") + 3, content.lastIndexOf("```"));
            }

            // JSON 파싱
            JsonNode jsonNode = objectMapper.readTree(jsonContent.trim());

            return new AiProblemResponseDto(
                    jsonNode.get("title").asText(),
                    jsonNode.get("content").asText(),
                    jsonNode.get("answer").asText(),
                    genres,
                    Difficulty.valueOf(jsonNode.get("difficulty").asText())
            );

        } catch (Exception e) {
            log.error("AI 응답 파싱 실패: {}", e.getMessage(), e);
            throw new RuntimeException("AI 응답을 파싱하는 중 오류가 발생했습니다.");
        }
    }

    public QuestionResponseDto processQuestion(QuestionRequestDto request) {
        try {
            log.info("질문 처리 시작 - problemId: {}, userQuestion: {}", request.getProblemId(), request.getUserQuestion());
            
            Problem problem = problemRepository.findById(request.getProblemId())
                    .orElseThrow(() -> new RuntimeException("문제를 찾을 수 없습니다."));
            
            log.info("문제 조회 완료 - title: {}, content: {}", problem.getTitle(), problem.getContent());
            
            String prompt = createQuestionPrompt(problem.getContent(), problem.getAnswer(), request.getUserQuestion());
            log.debug("생성된 프롬프트: {}", prompt);
            
            GmsApiRequestDto gmsRequest = createQuestionGmsRequest(prompt);
            GmsApiResponseDto gmsResponse = callGmsApi(gmsRequest);
            
            String response = gmsResponse.getChoices().get(0).getMessage().getContent().trim();
            log.info("AI 응답 원문: {}", response);
            
            try {
                // JSON 파싱 시도
                JsonNode jsonNode = objectMapper.readTree(response);
                String answer = jsonNode.get("answer").asText();
                String comment = jsonNode.has("comment") ? jsonNode.get("comment").asText() : null;
                
                log.info("파싱된 응답 - answer: {}, comment: {}", answer, comment);
                return new QuestionResponseDto(answer, comment);
                
            } catch (Exception e) {
                log.warn("JSON 파싱 실패, 기존 방식으로 fallback: {}", e.getMessage());
                
                // 기존 방식으로 fallback
                String finalResponse;
                if (response.contains("예")) {
                    finalResponse = "예";
                } else if (response.contains("아니오")) {
                    finalResponse = "아니오";
                } else {
                    finalResponse = "상관없음";
                }
                
                log.info("최종 응답: {}", finalResponse);
                return new QuestionResponseDto(finalResponse);
            }
            
        } catch (Exception e) {
            log.error("질문 처리 실패: {}", e.getMessage(), e);
            throw new RuntimeException("질문 처리 중 오류가 발생했습니다.");
        }
    }

    public AnswerCheckResponseDto checkAnswer(AnswerCheckRequestDto request) {
        try {
            log.info("정답 체크 시작 - problemId: {}, userAnswer: {}", request.getProblemId(), request.getUserAnswer());
            
            Problem problem = problemRepository.findById(request.getProblemId())
                    .orElseThrow(() -> new RuntimeException("문제를 찾을 수 없습니다."));

            log.info("정답 조회 완료 - answer: {}", problem.getAnswer());
            
            String prompt = createAnswerCheckPrompt(problem.getAnswer(), request.getUserAnswer());
            log.debug("생성된 프롬프트: {}", prompt);
            
            GmsApiRequestDto gmsRequest = createAnswerCheckGmsRequest(prompt);
            GmsApiResponseDto gmsResponse = callGmsApi(gmsRequest);
            
            String content = gmsResponse.getChoices().get(0).getMessage().getContent();
            log.info("AI 응답 원문: {}", content);
            
            // JSON 파싱
            JsonNode jsonNode = objectMapper.readTree(content.trim());
            int score = jsonNode.get("score").asInt();
            boolean isCorrect = jsonNode.get("is_correct").asBoolean();
            String comment = jsonNode.has("comment") ? jsonNode.get("comment").asText() : null;
            
            String message = isCorrect ? "맞습니다" : "틀렸습니다";
            
            log.info("정답 체크 결과 - score: {}, isCorrect: {}, message: {}, comment: {}", score, isCorrect, message, comment);
            
            return new AnswerCheckResponseDto(score, isCorrect, message, comment);
            
        } catch (Exception e) {
            log.error("정답 체크 실패: {}", e.getMessage(), e);
            throw new RuntimeException("정답 체크 중 오류가 발생했습니다.");
        }
    }

    private String createQuestionPrompt(String problem, String answer, String userQuestion) {
        return String.format(
                "역할: 바다거북수프 게임의 친근한 AI 출제자\n" +
                "문제: %s\n" +
                "정답: %s\n\n" +
                "사용자 질문: %s\n\n" +
                "1. 다음 중 하나로 답변: \"예\", \"아니오\", \"상관없음\"\n" +
                "2. 사용자가 사고의 방향을 잡을 수 있도록 도움이 되는 힌트성 코멘트 추가\n" +
                "3. 절대 정답을 직접 말하지 말고, 추리할 수 있는 방향성만 제시\n" +
                "JSON 형식으로 응답:\n" +
                "{\"answer\": \"예\", \"comment\": \"시간적 순서를 더 자세히 생각해보세요.\"}",
                problem, answer, userQuestion
        );
    }

    private String createAnswerCheckPrompt(String correctAnswer, String userAnswer) {
        return String.format(
                "역할: 바다거북수프 게임의 친근한 AI 출제자\n" +
                "정답: %s\n" +
                "사용자 답변: %s\n\n" +
                "1. 두 답변의 의미가 같은지 판단하고 유사도를 0-100으로 점수화\n" +
                "2. 80점 이상이면 정답으로 인정\n" +
                "3. 결과에 따른 격려 또는 힌트성 코멘트 추가 (절대 정답을 직접 언급하지 말 것)\n" +
                "JSON 형식으로 응답:\n" +
                "{\"score\": 85, \"is_correct\": true, \"comment\": \"정말 잘 추리하셨어요! 거의 다 맞히신 것 같습니다.\"}",
                correctAnswer, userAnswer
        );
    }

    private GmsApiRequestDto createQuestionGmsRequest(String prompt) {
        GmsApiRequestDto.Message systemMessage = new GmsApiRequestDto.Message("system",
                "당신은 바다거북수프 게임의 출제자입니다. " +
                "사용자의 질문에 대해 정확히 '예', '아니오', '상관없음' 중 하나로만 답변하고, " +
                "절대 정답을 직접 말하지 말고 추리 방향성만 힌트로 제공하세요.");
        GmsApiRequestDto.Message userMessage = new GmsApiRequestDto.Message("user", prompt);

        return new GmsApiRequestDto(model, List.of(systemMessage, userMessage), 50, 0.1);
    }

    private GmsApiRequestDto createAnswerCheckGmsRequest(String prompt) {
        GmsApiRequestDto.Message systemMessage = new GmsApiRequestDto.Message("system",
                "당신은 정답의 유사도를 판단하는 전문가입니다. " +
                "두 답변의 의미적 유사도를 정확히 판단하고 JSON 형식으로 응답하세요. " +
                "코멘트에서는 절대 정답을 직접 언급하지 말고 격려나 방향성 힌트만 제공하세요.");
        GmsApiRequestDto.Message userMessage = new GmsApiRequestDto.Message("user", prompt);

        return new GmsApiRequestDto(model, List.of(systemMessage, userMessage), 100, 0.1);
    }
}