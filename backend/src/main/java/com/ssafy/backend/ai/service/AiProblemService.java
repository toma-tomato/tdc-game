package com.ssafy.backend.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.backend.ai.dto.request.AiProblemRequestDto;
import com.ssafy.backend.ai.dto.request.GmsApiRequestDto;
import com.ssafy.backend.ai.dto.response.AiProblemResponseDto;
import com.ssafy.backend.ai.dto.response.GmsApiResponseDto;
import com.ssafy.backend.memory.type.Difficulty;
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
}