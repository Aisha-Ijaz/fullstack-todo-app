# Tasks: Authentication & Authorization Implementation

**Input**: Design documents from `/specs/1-auth-jwt-implementation/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 [P] Create backend directory structure: `backend/src/{models,services,api,middleware}`
- [ ] T002 [P] Create frontend directory structure: `frontend/src/{components,pages,services,lib}`
- [ ] T003 [P] Install backend dependencies: fastapi, sqlmodel, python-jose, passlib, better-auth
- [ ] T004 [P] Install frontend dependencies: next, better-auth, @types/node

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [ ] T005 [P] Create User model in backend/src/models/user.py with fields from data-model.md
- [ ] T006 [P] Create JWT token model in backend/src/models/token.py with fields from data-model.md
- [ ] T007 Create JWT utility functions in backend/src/lib/jwt_utils.py (encode/decode tokens)
- [ ] T008 Create password utility functions in backend/src/lib/password_utils.py (hash/verify)
- [ ] T009 Setup database connection and session in backend/src/db/database.py
- [ ] T010 Create JWT verification middleware in backend/src/middleware/auth_middleware.py
- [ ] T011 Configure Better Auth in frontend/src/lib/auth.js with JWT plugin

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration (Priority: P1) 🎯 MVP

**Goal**: Enable new users to register with email and password credentials

**Independent Test**: A new user can navigate to the registration page, provide valid credentials, and successfully create an account that persists in the system.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T012 [P] [US1] Contract test for /auth/register endpoint in backend/tests/contract/test_auth.py
- [ ] T013 [P] [US1] Integration test for user registration flow in backend/tests/integration/test_auth.py

### Implementation for User Story 1

- [ ] T014 [P] [US1] Create user registration endpoint in backend/src/api/auth.py
- [ ] T015 [P] [US1] Implement user registration service in backend/src/services/auth_service.py
- [ ] T016 [US1] Create registration form component in frontend/src/components/auth/RegisterForm.js
- [ ] T017 [US1] Create registration page in frontend/src/pages/auth/register.js
- [ ] T018 [US1] Add registration API call in frontend/src/services/auth_api.js
- [ ] T019 [US1] Add validation and error handling for registration

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - User Login (Priority: P1)

**Goal**: Allow registered users to authenticate with their credentials and receive a JWT token

**Independent Test**: A registered user can provide their credentials and receive a valid JWT token that grants access to protected resources.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T020 [P] [US2] Contract test for /auth/login endpoint in backend/tests/contract/test_auth.py
- [ ] T021 [P] [US2] Integration test for user login flow in backend/tests/integration/test_auth.py

### Implementation for User Story 2

- [ ] T022 [P] [US2] Create user login endpoint in backend/src/api/auth.py
- [ ] T023 [P] [US2] Implement user login service in backend/src/services/auth_service.py
- [ ] T024 [US2] Create login form component in frontend/src/components/auth/LoginForm.js
- [ ] T025 [US2] Create login page in frontend/src/pages/auth/login.js
- [ ] T026 [US2] Add login API call in frontend/src/services/auth_api.js
- [ ] T027 [US2] Store JWT token securely in frontend/src/lib/auth.js
- [ ] T028 [US2] Add validation and error handling for login

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Protected Resource Access (Priority: P2)

**Goal**: Allow authenticated users to access protected API endpoints using their JWT token

**Independent Test**: A user with a valid JWT token can access protected resources, while unauthorized requests are rejected.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T029 [P] [US3] Contract test for protected /todos endpoint in backend/tests/contract/test_todos.py
- [ ] T030 [P] [US3] Integration test for protected resource access in backend/tests/integration/test_todos.py

### Implementation for User Story 3

- [ ] T031 [P] [US3] Create protected todos endpoint in backend/src/api/todos.py
- [ ] T032 [P] [US3] Apply JWT middleware to protected endpoints in backend/src/api/todos.py
- [ ] T033 [US3] Create todos page in frontend/src/pages/todos/index.js
- [ ] T034 [US3] Add protected API call with JWT in frontend/src/services/todo_api.js
- [ ] T035 [US3] Redirect unauthenticated users from protected pages in frontend/src/components/ProtectedRoute.js

**Checkpoint**: At this point, User Stories 1, 2 AND 3 should all work independently

---

## Phase 6: User Story 4 - Token Validation (Priority: P2)

**Goal**: Validate JWT tokens on each protected request to ensure they are valid and not expired

**Independent Test**: The system properly validates JWT tokens and rejects requests with invalid or expired tokens.

### Tests for User Story 4 (OPTIONAL - only if tests requested) ⚠️

- [ ] T036 [P] [US4] Contract test for expired token handling in backend/tests/contract/test_auth.py
- [ ] T037 [P] [US4] Integration test for token validation in backend/tests/integration/test_auth.py

### Implementation for User Story 4

- [ ] T038 [P] [US4] Enhance JWT middleware to validate token expiration in backend/src/middleware/auth_middleware.py
- [ ] T039 [US4] Add token refresh mechanism in frontend/src/lib/auth.js
- [ ] T040 [US4] Handle 401 responses in frontend/src/services/api_client.js
- [ ] T041 [US4] Add token validation in frontend/src/hooks/useAuth.js

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T042 [P] Documentation updates in docs/
- [ ] T043 Code cleanup and refactoring
- [ ] T044 Performance optimization across all stories
- [ ] T045 [P] Additional unit tests (if requested) in backend/tests/unit/
- [ ] T046 Security hardening
- [ ] T047 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - Builds on authentication functionality

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Stories 1 & 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Registration)
4. Complete Phase 4: User Story 2 (Login)
5. **STOP and VALIDATE**: Test registration and login independently
6. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo
3. Add User Story 2 → Test independently → Deploy/Demo (MVP!)
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence