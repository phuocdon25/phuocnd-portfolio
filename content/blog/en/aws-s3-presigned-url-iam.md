---
title: "AWS S3: Presigned Uploads and IAM Least Privilege"
excerpt: "Understand backend responsibilities in direct-to-S3 uploads and the authority carried by a signed URL."
date: "2026-12-07"
category: "Cloud · AWS"
updated: "2026-12-07"
---

Direct browser-to-S3 uploads keep file bytes off the application server, but the backend still controls permission, object identity, and publication. This walkthrough uses AWS SDK for JavaScript v3 and a private test bucket.

It assumes a bucket, region, and suitable server credentials already exist. The snippets are integration pieces, not a complete deployed upload API.

## 1. Separate authorization, transfer, and finalization

An authenticated browser asks to upload an image. The backend checks permission, records a pending upload owned by that user, and signs a server-selected key. The browser PUTs the bytes to S3, then finalizes using the upload ID.

Finalization must look up the caller's upload record and inspect the object before making it usable. Never attach an arbitrary client-supplied key directly to a profile.

## 2. Limit the signing role

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:PutObject",
    "Resource": "arn:aws:s3:::YOUR_PRIVATE_BUCKET/uploads/*"
  }]
}
```

Replace the bucket placeholder. This policy demonstrates PutObject scope only; inspection, encryption, and publication may require separately scoped capabilities.

IAM permission and application-user permission are different layers. Follow [IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html): use least privilege and appropriate temporary credentials rather than exposing long-lived keys in the frontend.

## 3. Sign a server-generated key

```js
// Server-side helper; npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
import { randomUUID } from "node:crypto";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({ region: process.env.AWS_REGION });

export async function signImageUpload(authorizedUserId, contentType) {
  const extensions = { "image/jpeg": "jpg", "image/png": "png" };
  const ext = extensions[contentType];
  if (!ext) throw new Error("Unsupported content type");
  if (!process.env.UPLOAD_BUCKET) throw new Error("Missing bucket");

  const key = `uploads/${encodeURIComponent(authorizedUserId)}/${randomUUID()}.${ext}`;
  const command = new PutObjectCommand({
    Bucket: process.env.UPLOAD_BUCKET,
    Key: key,
    ContentType: contentType,
  });
  const url = await getSignedUrl(s3, command, { expiresIn: 60 });
  return { key, url, contentType };
}
```

The helper's user ID must come from a verified session. A UUID avoids reusing an old upload key. Do not trust the original filename as a storage path.

The allowlist checks a declared Content-Type, not the actual bytes, and this helper is not a complete upload-size enforcement strategy. Choose an upload mechanism with the required constraints and inspect the uploaded object before publication.

## 4. Transfer and finalize

Use fetch with method PUT, the issued Content-Type, and the File as body. Call finalize only after a successful response. For CORS failures, inspect the bucket's allowed origin, PUT method, and headers. CORS configuration does not grant IAM authorization.

Finalization, content inspection, abandoned-upload cleanup, and image delivery are intentionally outside this signing helper and remain necessary production work.

## 5. Know what the URL permits

[AWS documents](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) that presigned URLs may be reused until expiry and can overwrite an existing object at the same key. They are not inherently single-use tokens. Signing credentials can further limit their lifetime.

Do not log full signed URLs. Marking an upload complete in the database does not revoke an outstanding PUT URL. Consider publishing a verified copy under a separate key or a suitable version-control strategy when post-finalization replacement matters.

## 6. Test the boundaries

Exercise allowed images, unsupported declared types, expired URLs, and cross-user finalization attempts. Confirm objects stay private before approval. Use a disposable bucket/prefix and synthetic files so cleanup is straightforward.

## References

- [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [AWS IAM — Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [AWS SDK for JavaScript v3 — S3 examples](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_s3_code_examples.html)
- [AWS S3 — CORS configuration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ManageCorsUsing.html)
