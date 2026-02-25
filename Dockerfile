# XpertAgent Sandbox Container
# This container provides a safe, isolated environment for agent code execution

FROM node:20-slim

# Install common tools
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    curl \
    wget \
    git \
    jq \
    && rm -rf /var/lib/apt/lists/*

# Create workspace
WORKDIR /workspace

# Security: run as non-root user
RUN groupadd -r agent && useradd -r -g agent -d /workspace agent
RUN chown -R agent:agent /workspace

# Set resource limits via Docker run flags:
# docker run --memory=512m --cpus=1 --network=bridge xpertagent/sandbox

USER agent

CMD ["bash"]
