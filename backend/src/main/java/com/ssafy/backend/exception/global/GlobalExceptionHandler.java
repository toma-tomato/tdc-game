package com.ssafy.backend.exception.global;

import com.ssafy.backend.exception.annotation.ErrorInfo;
import com.ssafy.backend.exception.core.BaseException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 커스텀 예외 처리 (BaseException을 상속받은 모든 예외)
     * @ErrorInfo 어노테이션의 정보를 자동으로 읽어서 응답 생성
     */
    @ExceptionHandler(BaseException.class)
    public ResponseEntity<ErrorResponse> handleBaseException(BaseException exception) {
        ErrorInfo errorInfo = exception.getErrorInfo();

        if (errorInfo != null) {
            // 어노테이션 정보가 있는 경우
            ErrorResponse errorResponse = new ErrorResponse(
                    errorInfo.status().value(),
                    errorInfo.errorCode(),
                    exception.getMessage() != null ? exception.getMessage() : errorInfo.message()
            );

            // 로깅
            log.warn("[{}] {} - {}",
                    errorInfo.errorCode(),
                    exception.getClass().getSimpleName(),
                    exception.getMessage());

            return ResponseEntity.status(errorInfo.status()).body(errorResponse);
        } else {
            // 어노테이션이 없는 경우 기본 처리
            log.error("@ErrorInfo annotation not found for: {}", exception.getClass().getName());
            ErrorResponse errorResponse = new ErrorResponse(
                    HttpStatus.INTERNAL_SERVER_ERROR.value(),
                    "UNKNOWN_ERROR",
                    exception.getMessage()
            );
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }

    /**
     * 요청 파라미터 누락
     */
    @ExceptionHandler(MissingServletRequestParameterException.class)
    public ResponseEntity<ErrorResponse> handleMissingServletRequestParameter(
            MissingServletRequestParameterException exception) {
        log.warn("Missing required parameter: {}", exception.getParameterName());

        ErrorResponse error = new ErrorResponse(
                400,
                "MISSING_PARAMETER",
                "필수 파라미터가 누락되었습니다: " + exception.getParameterName()
        );
        return ResponseEntity.badRequest().body(error);
    }

    /**
     * 요청 본문 읽기 실패
     */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleHttpMessageNotReadable(
            HttpMessageNotReadableException exception) {
        log.warn("HTTP message not readable: {}", exception.getMessage());

        ErrorResponse error = new ErrorResponse(
                400,
                "INVALID_REQUEST_BODY",
                "요청 본문이 올바르지 않거나 누락되었습니다."
        );
        return ResponseEntity.badRequest().body(error);
    }

    /**
     * 유효성 검증 실패
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleMethodArgumentNotValid(
            MethodArgumentNotValidException exception) {
        String message = exception.getBindingResult().getFieldError() != null
                ? exception.getBindingResult().getFieldError().getDefaultMessage()
                : "필수 입력값이 누락되었습니다.";

        log.warn("Validation failed: {}", message);

        ErrorResponse error = new ErrorResponse(
                400,
                "VALIDATION_FAILED",
                message
        );
        return ResponseEntity.badRequest().body(error);
    }

    /**
     * Spring Security 사용자명 찾기 실패
     */
    @ExceptionHandler(UsernameNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleUsernameNotFound(
            UsernameNotFoundException exception) {
        log.warn("Username not found: {}", exception.getMessage());

        ErrorResponse error = new ErrorResponse(
                401,
                "USER_NOT_FOUND",
                "해당 사용자를 찾을 수 없습니다."
        );
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }

    /**
     * 모든 기타 예외 처리 (최후의 보루)
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception exception) {
        log.error("Unhandled exception occurred", exception);

        ErrorResponse error = new ErrorResponse(
                500,
                "INTERNAL_SERVER_ERROR",
                "서버 내부 오류가 발생했습니다."
        );
        return ResponseEntity.internalServerError().body(error);
    }
}