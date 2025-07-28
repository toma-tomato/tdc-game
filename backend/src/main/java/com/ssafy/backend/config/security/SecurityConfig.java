package com.ssafy.backend.config.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration // 설정 파일
@EnableWebSecurity // spring security 기능 활성화
public class SecurityConfig {


    @Bean //  HTTP 요청이 들어올 때마다 필터부터 실행
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable()) // csrf 공격 방지 비활성화
                .httpBasic(httpBasic -> httpBasic.disable()) // 아이디/비밀번호 팝업 창 비활성화
                .authorizeHttpRequests(authorizeRequests -> authorizeRequests.anyRequest().permitAll()); // 모든 HTTP 요청에 대해 허용
        return http.build();
    }
}
