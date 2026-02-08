# Tasks: Backend API & Database

**Input**: Design documents from `/specs/2-backend-api-database/`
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

- [ ] T001 Create backend directory structure: `backend/src/{models,services,api,middleware,schemas}`
- [ ] T002 [P] Install backend dependencies: fastapi, sqlmodel, psycopg2-binary, python-jose[cryptography], passlib[bcrypt], python-multipart
- [ ] T003 Create backend requirements.txt file with all dependencies
- [ ] T004 Create backend configuration file: `backend/src/config.py`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [ ] T005 [P] Create Task model in backend/src/models/task.py with fields from data-model.md
- [ ] T006 [P] Create Task schema files in backend/src/schemas/task.py (TaskCreate, TaskRead, TaskUpdate)
- [ ] T007 Create database connection and session in backend/src/database.py
- [ ] T008 Create JWT verification middleware in backend/src/middleware/auth_middleware.py
- [ ] T009 Create main FastAPI application in backend/src/main.py
- [ ] T010 Create API router setup in backend/src/api/__init__.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create Task (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to create new todo tasks with title, description, and due date

**Independent Test**: An authenticated user can submit a request to create a new task and see it appear in their task list.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US1] Contract test for /tasks POST endpoint in backend/tests/contract/test_tasks.py
- [ ] T012 [P] [US1] Integration test for task creation flow in backend/tests/integration/test_tasks.py

### Implementation for User Story 1

- [ ] T013 [P] [US1] Create task creation service in backend/src/services/task_service.py
- [ ] T014 [US1] Create task creation endpoint in backend/src/api/v1/tasks.py
- [ ] T015 [US1] Add task creation to main API router in backend/src/api/v1/__init__.py
- [ ] T016 [US1] Add validation and error handling for task creation

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Tasks (Priority: P1)

**Goal**: Allow authenticated users to view their own todo tasks with filtering and pagination

**Independent Test**: An authenticated user can retrieve a list of their tasks, and the results only include tasks belonging to them.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T017 [P] [US2] Contract test for /tasks GET endpoint in backend/tests/contract/test_tasks.py
- [ ] T018 [P] [US2] Integration test for task retrieval flow in backend/tests/integration/test_tasks.py

### Implementation for User Story 2

- [ ] T019 [P] [US2] Create task retrieval service in backend/src/services/task_service.py
- [ ] T020 [US2] Create task retrieval endpoint in backend/src/api/v1/tasks.py
- [ ] T021 [US2] Add user filtering to task retrieval in backend/src/services/task_service.py
- [ ] T022 [US2] Add pagination support to task retrieval in backend/src/api/v1/tasks.py

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Update Task (Priority: P2)

**Goal**: Allow authenticated users to modify their existing todo tasks

**Independent Test**: An authenticated user can update a task they own, and the changes are persisted.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T023 [P] [US3] Contract test for /tasks/{id} PUT endpoint in backend/tests/contract/test_tasks.py
- [ ] T024 [P] [US3] Integration test for task update flow in backend/tests/integration/test_tasks.py

### Implementation for User Story 3

- [ ] T025 [P] [US3] Create task update service in backend/src/services/task_service.py
- [ ] T026 [US3] Create task update endpoint in backend/src/api/v1/tasks.py
- [ ] T027 [US3] Add authorization check to ensure user owns task in backend/src/services/task_service.py
- [ ] T028 [US3] Add validation and error handling for task updates

**Checkpoint**: At this point, User Stories 1, 2 AND 3 should all work independently

---

## Phase 6: User Story 4 - Delete Task (Priority: P2)

**Goal**: Allow authenticated users to delete their own todo tasks

**Independent Test**: An authenticated user can delete a task they own, and it's removed from the database.

### Tests for User Story 4 (OPTIONAL - only if tests requested) ⚠️

- [ ] T029 [P] [US4] Contract test for /tasks/{id} DELETE endpoint in backend/tests/contract/test_tasks.py
- [ ] T030 [P] [US4] Integration test for task deletion flow in backend/tests/integration/test_tasks.py

### Implementation for User Story 4

- [ ] T031 [P] [US4] Create task deletion service in backend/src/services/task_service.py
- [ ] T032 [US4] Create task deletion endpoint in backend/src/api/v1/tasks.py
- [ ] T033 [US4] Add authorization check to ensure user owns task in backend/src/services/task_service.py
- [ ] T034 [US4] Add validation and error handling for task deletion

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T035 [P] Documentation updates in docs/
- [ ] T036 Code cleanup and refactoring
- [ ] T037 Performance optimization across all stories
- [ ] T038 [P] Additional unit tests (if requested) in backend/tests/unit/
- [ ] T039 Security hardening
- [ ] T040 Run quickstart.md validation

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
3. Complete Phase 3: User Story 1 (Create Task)
4. Complete Phase 4: User Story 2 (View Tasks)
5. **STOP and VALIDATE**: Test task creation and viewing independently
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