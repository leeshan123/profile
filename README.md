# 이승환 | Java·Spring Developer

> 문제를 끝까지 파고들고, 배운 것을 코드로 남기는 개발자입니다.

[Portfolio](https://leeshan123.github.io/profile/) · [Email](mailto:leeshan123@Naver.com) · [Blog](https://leeshan.tistory.com/) · [GitHub](https://github.com/leeshan123)

## 1. About Me

안녕하세요. Java와 Spring을 중심으로 웹 서비스를 개발하고 운영해 온 이승환입니다.

저는 기능이 동작하는 데서 멈추지 않고 서비스가 왜 느리고 왜 실패하는지 이해하려고 합니다. 로그와 요청 흐름으로 원인을 좁히고, 개선은 수치로 확인하며, 새로 배운 내용은 작은 코드로 다시 만들어 봅니다.

| 구분 | 내용 |
| --- | --- |
| 이름 | 이승환 |
| Email | [leeshan123@Naver.com](mailto:leeshan123@Naver.com) |
| Blog | [leeshan.tistory.com](https://leeshan.tistory.com/) |
| GitHub | [github.com/leeshan123](https://github.com/leeshan123) |
| Portfolio | [leeshan123.github.io/profile](https://leeshan123.github.io/profile/) |

## 2. Experience in Numbers

| 숫자 | 경험 |
| --- | --- |
| `3.5초 → 2.2초` | 온통청년 메인페이지의 최대 로딩 시간을 약 `37%` 줄였습니다. |
| `약 20만 건` | 영화 약 `13만 건`과 영화인 약 `7만 건`을 수집해 자체 DB를 구축했습니다. |
| `4개` | 개인·실무 프로젝트에서 기능 개발과 서비스 운영을 경험했습니다. |
| `3+1개` | 정기 스터디 3개와 업무 기반 개인 학습을 이어가고 있습니다. |

## 3. Project Experience

### 3.1. 안성포털

대민 포털을 운영하며 인증 연계, DB 인스턴스 중단, 외부 API 지연을 로그와 요청 흐름으로 추적하고 서비스 안정성을 개선했습니다.

- **모바일 신분증 연계 안정화**

  브라우저 → 웹 서버 → WAS → SP → 콜백 흐름을 나누고 노드별 로그·설정·프로세스를 비교했습니다. 주 센터 전환 후에도 남아 있던 `/etc/hosts`의 임시 SP 매핑을 수정하고, 각 WAS에서 인증이 정상 동작하는지 확인했습니다.

- **ASDB 인스턴스 중단 및 물리 메모리 장애 대응**

  메인 포털의 HTTP 500 오류에서 양쪽 WAS에 공통으로 발생한 `ORA-12505`를 확인하고, 리스너는 정상이지만 DB 인스턴스 프로세스가 사라진 상태를 확인했습니다. 재기동 약 5분 후 다시 중단되는 현상과 OS의 메모리 손상 로그로 물리 메모리 장애를 파악했습니다. 반복 재기동을 중단하고 장애 근거를 인프라 담당자에게 전달한 뒤 서비스 복구를 확인했습니다.

- **외부 API 대기로 인한 요청 스레드 장기 점유 해소**

  Jennifer에서 일부 외부 API 갱신 요청이 18시간 이상 이어지는 현상을 확인하고, 연결·읽기 타임아웃이 없는 호출을 찾아 각각 5초·15초로 제한했습니다. 2xx 이외 응답을 오류로 처리하고, `try-with-resources`로 Reader를 닫고 `finally`에서 연결을 해제하도록 개선했습니다. 이후 1주일간 모니터링하며 동일 현상이 재발하지 않음을 확인했습니다.

`Java` `Spring` `Oracle` `Resin` `Linux` `HTTP API` `Jennifer`

### 3.2. 온통청년

공공정보 플랫폼을 운영하며 성능 병목, 외부 인증 의존성, 분산 환경의 로그인 상태를 개선했습니다.

- **메인페이지 로딩 시간 약 37% 개선**

  메인 요청 1건에서 AOP의 사용자 ID → 이름 변환이 동기 HTTP 호출을 60회 이상 발생시키는 것을 확인했습니다. 사용하지 않는 CSS·JS와 불필요한 DB 조회를 줄이고 해당 변환을 메인 API에서 제외해, 최대 로딩 시간을 3.5초에서 2.2초로 약 37% 개선했습니다.

- **외부 인증 장애 대응과 서비스 연속성 확보**

  정부 데이터센터 화재로 외부 인증 연계에 장애가 발생하자, 외부 API 목록과 영향 범위를 정리하고 장애가 발생한 기능을 비활성화했습니다. 임시 대체 로그인 경로의 설계·구현에 참여해 서비스 연속성 확보에 기여하고, 외부 연계 복구 후 데이터 안정화와 기능의 순차 복구를 지원했습니다.

- **Redis 기반 다중 서버 중복 로그인 차단**

  서버별 세션만으로 로그인 상태를 관리하던 초기 구현에서 요청이 다른 서버로 전달되면 중복 로그인을 차단하지 못했습니다. 약 2주간 가이드·로그·코드를 분석하고 Redis와 세션을 연계한 공통 로그인 상태 검증을 적용해, 어느 서버에서도 일관된 기준으로 중복 로그인을 차단하도록 개선했습니다.

`Java` `Spring` `Redis` `SQL` `HTTP API` `JavaScript`

### 3.3. 영화의봄

**개인 팀 프로젝트 · 4인**

역할: **팀장**

`2024.03 — 2024.05`

영화 데이터와 커뮤니티 기능을 제공하는 플랫폼을 만들었습니다.

- KOBIS에서 영화 약 13만 건과 영화인 약 7만 건을 수집해 자체 DB를 구축하고 TMDB 정보와 조합했습니다.
- 데이터 수집·가공·저장 흐름을 설계하고 측정 결과와 다이어그램으로 팀의 기술 방향을 조율했습니다.
- 관객 수 놀이터 게시판 CRUD, 검색 쿼리 개선, 관리자 AJAX 조회를 구현했습니다.
- Google 로그인과 회원 통계 기능을 구현했습니다.

`Java` `Spring` `MyBatis` `MariaDB` `Gson` `AJAX`

### 3.4. 본인확인지원포털

외부 개발사의 배포 산출물을 검증하고, 독립 Spring Boot 인스턴스와 Apache 리버스 프록시로 기존 서비스에 신규 경로를 연계했습니다.

- **배포 산출물 검증과 외부 개발사 협업**

  전달받은 WAR 산출물의 패키징·실행 방식을 분석하고, 로컬 테스트에서 log4jdbc 라이브러리 누락으로 DataSource 생성이 실패하는 원인을 확인했습니다. 재현한 오류와 누락된 의존성 정보를 근거로 외부 개발사에 수정 산출물을 요청하고 배포 조건을 조율했습니다.

- **독립 Spring Boot 인스턴스로 배포 영향 분리**

  기존 Tomcat과 분리된 Spring Boot 인스턴스로 신규 서비스를 구성했습니다. PID를 확인하는 기동·종료 스크립트와 프로파일·외부 설정을 정리하고, 실행 프로세스·포트·로그를 확인해 기존 서비스와 배포·재기동의 영향 범위를 분리했습니다.

- **Apache 리버스 프록시로 서비스 경로 연계**

  신규 센터 경로를 기존 mod_jk 연계 대상에서 제외하고, Apache의 ProxyPass와 ProxyPassReverse로 Spring Boot 인스턴스에 연결했습니다. 나머지 경로는 기존 Tomcat으로 전달되도록 구성해, 기존 서비스의 연결을 유지하면서 신규 서비스 경로를 연계했습니다.

`Java` `Spring Boot` `Apache` `Tomcat` `Linux` `Shell` `Reverse Proxy`

## 4. Public Learning Labs

실무에서 생긴 궁금증을 업무 소스나 실제 사용자 데이터 없이 일반화해 다시 구현한 저장소입니다.

| 프로젝트 | 확인한 질문 |
| --- | --- |
| [HTTP Response Contract Lab](https://github.com/leeshan123/http-response-contract-lab) | HTTP Status와 본문 코드는 어떤 책임을 가져야 하는가? |
| [Excel Architecture Lab](https://github.com/leeshan123/excel-architecture-lab) | 하드코딩된 Excel 업로드·다운로드를 공통 처리와 업무별 로직으로 어떻게 분리하는가? |
| [Client IP Infrastructure Lab](https://github.com/leeshan123/client-ip-infrastructure-lab) | Reverse Proxy 환경에서 전달 헤더를 어디까지 신뢰할 수 있는가? |
| [HTTP Message Lab](https://github.com/leeshan123/http-message-lab) | 원시 HTTP 메시지를 객체로 모델링하면 무엇이 달라지는가? |
| [Hierarchical Menu Lab](https://github.com/leeshan123/hierarchical-menu-lab) | 계층형 메뉴의 저장 모델과 화면 모델은 어떻게 분리하는가? |
| [Frontend Basics Labs](https://github.com/leeshan123/frontend-basics-labs) | 프레임워크 없이 의미 구조와 반응형 화면을 어떻게 만드는가? |

## 5. Learning System

- **운영체제 스터디** · `2025.03 — 2025.05`

  주 1회 발표와 토론으로 프로세스, 메모리, 동시성을 서버 운영 관점과 연결했습니다.

- **알고리즘 스터디** · `2025.06 — 2025.12`

  Java 문제 풀이와 코드 리뷰로 복잡도, 가독성, 대안 로직을 비교했습니다.

- **HTTP 스터디와 구현 실습** · `진행 중`

  매주 교재 2장씩 학습·발표하고, 개념을 확인할 수 있는 실습 코드를 구현합니다.

- **업무 기반 개인 학습** · `상시 진행`

  궁금했던 동작과 개선 아이디어를 업무 소스 없이 다시 만들어 비교·검증합니다.

## 6. Skills

| 영역 | 사용 기술 |
| --- | --- |
| Backend | Java, Spring, Spring Boot |
| Data | Oracle, MariaDB, SQL, Redis |
| Frontend | HTML, CSS, JavaScript, Thymeleaf, JSP |
| Infrastructure | Nginx, Tomcat, Reverse Proxy, Docker, GitHub Actions |
