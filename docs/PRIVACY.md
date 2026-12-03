# Local data handling

The server binds to 127.0.0.1 by default. Uploads, processing, rendering and inference are local; no patient images are sent to an AI API. The app retains original uploads, reconstructed volumes, reports and local audit logs. DICOM files may contain identifying metadata. No automatic de-identification, encrypted database or production retention/compliance system is provided.

Authentication, role checks, cookie CSRF protection, path containment, upload limits and archive validation are implemented. Public study responses omit server file paths. Model files must come from a trusted source. This is a local educational/research prototype; internet deployment and multi-tenant use need additional security, rate limiting, access partitioning, backup and operational review.

Original shipped demonstration data are explicitly marked. Known demo-patient uploads and filenames marked synthetic are automatically tagged as test studies. Other research inputs can be marked test in the upload form. Unknown real-world provenance cannot be inferred automatically.
