LINT_FLAGS=
export STORYBOOK_DISABLE_TELEMETRY=1

PNPM?=pnpm -s
PNPM_SCRIPTS:=$(shell jq '.scripts | to_entries[] | .key ' -r < package.json)

# Enable corepack's pnpm shim and install the exact pnpm version (and sha)
# pinned in the packageManager field of package.json.
.pnpm_init: package.json
	corepack enable pnpm
	corepack install
	@touch $@

node_modules: package.json pnpm-lock.yaml | .pnpm_init
	$(PNPM) install --frozen-lockfile
	@touch $@

.PHONY: dependencies
dependencies: node_modules package.json pnpm-lock.yaml

lint: ARGS=$(LINT_FLAGS)
$(PNPM_SCRIPTS): dependencies
	$(PNPM) $@ $(ARGS)
