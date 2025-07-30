.PHONY: dev install build clean lint lint-fix

# Default target
dev: node_modules
	yarn dev

# Install dependencies if node_modules doesn't exist or is outdated
install:
	yarn install

# Lint code with prettier and eslint
lint:
	yarn run prettier --check .
	yarn run eslint .

# Fix code formatting with prettier
lint-fix:
	yarn run prettier --write .

# Build for production
build: node_modules
	yarn build

# Generate and Serve static site locally on port 3001
serve:
	yarn generate
	cd .output/public && python -m http.server 3001

# Clean dependencies
clean:
	rm -rf node_modules
	rm -rf .nuxt
	rm -rf .output