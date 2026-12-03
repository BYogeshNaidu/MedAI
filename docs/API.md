# API overview

Interactive schema: http://127.0.0.1:8000/docs while the backend runs.

All patient, study, model-change and report routes require authentication. Login returns a bearer token and an HttpOnly SameSite cookie. Cookie-only mutations additionally require the returned `X-CSRF-Token`; bearer requests do not use ambient-cookie authorization.

- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- `GET/POST /api/patients`, `GET/PUT /api/patients/{id}`
- `POST /api/examinations`: multipart patient_id, kind, options JSON and files. Demo prediction mode is rejected.
- `GET /api/examinations`: q (patient or study ID), kind, status, patient_id, date_from/date_to (upload date), newest/oldest order, offset/limit, include_demo.
- `GET /api/examinations/{id}`: actual stored state and result.
- `POST /api/examinations/{id}/run`: MRI series_ids, modality_map, run_model and preprocessed_confirmed. Duplicate active jobs rejected.
- `POST /api/examinations/{id}/cancel`: cooperative cancellation.
- `GET /api/examinations/{id}/mri/slice`: plane, index, modality, window, level, overlay/mode, opacity.
- `GET /api/examinations/{id}/mri/mesh`: actual mask-derived mesh when available.
- `GET /api/examinations/{id}/assets/{key}`: authenticated generated asset.
- `POST /api/examinations/{id}/reports`, `GET /api/reports`
- `GET /api/reports/{id}/preview`, `/pages/{index}`, `/pdf?download=true`
- `GET /api/dashboard`, `GET /api/models`, `POST /api/models/{kind}/verify`
- `GET /api/audit`, `GET/PUT /api/settings`

Statuses include QUEUED, PROCESSING, AWAITING_SELECTION, COMPLETED, FAILED and CANCELLED. COMPLETED means the processing workflow completed; `result.inference_executed` and model status determine whether AI actually ran.
