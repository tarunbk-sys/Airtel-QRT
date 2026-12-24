# APB SLA & Tag Checker - everything one Jenkins run needs, in one image:
#   node 20 + the tool (with its xlsx library) + aws cli + python3 (for the zip) + IST time zone
FROM node:20-bookworm-slim

ENV TZ=Asia/Kolkata \
    NODE_OPTIONS=--max-old-space-size=8192

RUN apt-get update \
 && apt-get install -y --no-install-recommends awscli ca-certificates tzdata \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY core.js run_check.js html_export.js notify_chat.js ./
RUN mkdir -p /work && chown node:node /work

# uid 1000, the same user as the Jenkins jnlp container, so both can write the workspace
USER node

WORKDIR /work

# The container runs the tool. Jenkins downloads the report from S3 into input/ first.
# Default = the same as the HTML: newest file in input/, every download file, issues only, written to output/
#   docker run -v "$PWD:/work" <image>
# Other options replace the defaults:  docker run -v "$PWD:/work" <image> input --latest --full --cm-id 1000295
ENTRYPOINT ["node", "/app/run_check.js"]
CMD ["input", "--latest", "--out", "output", "--full", "--issues-only"]
